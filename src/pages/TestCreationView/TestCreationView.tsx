import React, { useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import styles from './TestCreationView.module.css';
import confStyles from '../ConfirmationScreen/ConfirmationScreen.module.css';
import { useNavigate } from 'react-router-dom';
import { images } from '../../data/imageData';
import { MainLayout } from '../../components/layout/MainLayout/MainLayout';
import { QuestionSidebar } from '../../components/layout/QuestionSidebar/QuestionSidebar';
import { EditTestModal } from '../EditTestModal/EditTestModal';
import { EditSvg, TagSvg, ClockSvg, InfoCircleSvg, FileSvg, DeleteSvg, PlusSvg, DownloadSvg } from '../../data/svgData';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import { Modal, Table, Tag } from 'antd';


const questionModules = {
  toolbar: [
    ['bold', 'italic', 'underline', 'strike'],
    ['link', 'image'],
    [{ align: [] }],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ script: 'sub' }, { script: 'super' }],
    ['clean'],
  ],
};

const questionFormats = [
  'bold', 'italic', 'underline', 'strike',
  'link', 'image',
  'align',
  'list',
  'script',
];


function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const cols: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        cols.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    cols.push(current.trim());
    rows.push(cols);
  }
  return rows;
}

function mapCorrectAnswer(raw: string): string {
  const v = raw.trim().toUpperCase().replace(/^OPTION\s*/, '');
  if (v === 'A') return 'option1';
  if (v === 'B') return 'option2';
  if (v === 'C') return 'option3';
  if (v === 'D') return 'option4';
  const lower = raw.trim().toLowerCase().replace(/\s+/g, '');
  if (/^option[1-4]$/.test(lower)) return lower;
  return 'option1';
}

function downloadTemplate() {
  const header = 'Question,Option A,Option B,Option C,Option D,Correct Answer,Solution';
  const sample = '"What is 2 + 2?","3","4","5","6","B","2 + 2 equals 4 by basic arithmetic."';
  const blob = new Blob([header + '\n' + sample], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'questions_template.csv'; a.click();
  URL.revokeObjectURL(url);
}

const previewColumns = [
  { title: '#', dataIndex: 'index', width: 48, render: (_: any, __: any, i: number) => i + 1 },
  { title: 'Question', dataIndex: 'question', ellipsis: true, width: 220 },
  { title: 'Opt A', dataIndex: 'option1', ellipsis: true, width: 120 },
  { title: 'Opt B', dataIndex: 'option2', ellipsis: true, width: 120 },
  { title: 'Opt C', dataIndex: 'option3', ellipsis: true, width: 120 },
  { title: 'Opt D', dataIndex: 'option4', ellipsis: true, width: 120 },
  {
    title: 'Correct', dataIndex: 'correct_option', width: 80,
    render: (v: string) => {
      const map: Record<string, string> = { option1: 'A', option2: 'B', option3: 'C', option4: 'D' };
      return <Tag color="green">{map[v] ?? v}</Tag>;
    }
  },
  { title: 'Solution', dataIndex: 'explanation', ellipsis: true, width: 160 },
];


const emptyQuestion = {
  question: '',
  option1: '', option2: '', option3: '', option4: '',
  correct_option: 'option1',
  explanation: '',
  difficulty: 'easy',
  topic: '',
  subTopic: '',
};

export const TestCreationView: React.FC = () => {
  const navigate = useNavigate();
  const [setupData, setSetupData] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState({ ...emptyQuestion });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const csvInputRef = useRef<HTMLInputElement>(null);
  const [csvPreview, setCsvPreview] = useState<any[]>([]);
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvTrimmed, setCsvTrimmed] = useState(false);

  useEffect(() => {
    const data = sessionStorage.getItem('testSetupData');
    if (!data) {
      navigate('/chapter-wise');
    } else {
      const parsed = JSON.parse(data);
      setSetupData(parsed);
      const defaultTopic = parsed.topics?.[0] || '';
      const defaultSubTopic = parsed.subTopicsByTopic?.[defaultTopic]?.[0]?.id || '';
      setCurrentQuestion(prev => ({ ...prev, topic: defaultTopic, subTopic: defaultSubTopic }));
    }
  }, [navigate]);

  if (!setupData) return null;

  const totalNeeded = parseInt(setupData.noOfQuestions || '50');
  const slotsRemaining = totalNeeded - questions.length;

  const testTopics: Array<{ id: string; name: string }> =
    Array.isArray(setupData.topics) && setupData.topics.length > 0
      ? setupData.topics.map((id: string, i: number) => ({ id, name: setupData.topicNames?.[i] || id }))
      : setupData.topic && setupData.topic !== 'N/A'
      ? [{ id: setupData.topic, name: setupData.topicName || setupData.topic }]
      : [];

  const singleTopic = testTopics.length === 1;

  const availableSubTopics: Array<{ id: string; name: string }> =
    currentQuestion.topic && setupData.subTopicsByTopic?.[currentQuestion.topic]
      ? (setupData.subTopicsByTopic[currentQuestion.topic] as any[]).map((st: any) => ({ id: st.id, name: st.name }))
      : [];

  const singleSubTopic = availableSubTopics.length === 1;

  const handleSaveModal = async (updatedData: any) => {
    try {
      if (setupData.id) {
        await api.put(`/tests/${setupData.id}`, {
          name: updatedData.testName,
          total_questions: parseInt(updatedData.noOfQuestions),
          total_time: parseInt(updatedData.duration),
          total_marks: parseInt(updatedData.correctAnswer) * parseInt(updatedData.noOfQuestions),
          difficulty: updatedData.difficulty?.toLowerCase(),
          correct_marks: parseInt(updatedData.correctAnswer),
          wrong_marks: parseInt(updatedData.wrongAnswer),
          unattempt_marks: parseInt(updatedData.unattempted),
          subject: updatedData.subjectName,
          topics: Array.isArray(updatedData.topics) ? updatedData.topics : (updatedData.topic ? [updatedData.topic] : []),
          sub_topics: Array.isArray(updatedData.subTopics) ? updatedData.subTopics : (updatedData.subTopic ? [updatedData.subTopic] : []),
        });
      }
      setSetupData({ ...setupData, ...updatedData });
      sessionStorage.setItem('testSetupData', JSON.stringify({ ...setupData, ...updatedData }));
      setShowEditModal(false);
      toast.success('Test details updated');
    } catch (err: any) {
      try {
        const jsonPart = err.message.substring(err.message.indexOf('['));
        const errors = JSON.parse(jsonPart);
        toast.error('Failed to update test: ' + (errors[0]?.msg || err.message));
      } catch { toast.error('Failed to update test: ' + err.message); }
    }
  };

  const handleQuestionChange = (field: string, value: string) =>
    setCurrentQuestion(prev => ({ ...prev, [field]: value }));

  const handleTopicChange = (topicId: string) => {
    const firstSubTopic = setupData.subTopicsByTopic?.[topicId]?.[0]?.id || '';
    setCurrentQuestion(prev => ({ ...prev, topic: topicId, subTopic: firstSubTopic }));
  };

  const isQuillEmpty = (html: string) =>
    !html || html === '<p><br></p>' || html.trim() === '';

  const buildPayload = (q: typeof currentQuestion) => {
    const topicId = q.topic || testTopics[0]?.id || '';
    const subTopicId = q.subTopic || setupData.subTopicsByTopic?.[topicId]?.[0]?.id || '';
    
    const topicName = testTopics.find((t: any) => t.id === topicId)?.name || topicId;
    const subTopicsList = setupData.subTopicsByTopic?.[topicId] as any[];
    const subTopicName = subTopicsList?.find(s => s.id === subTopicId)?.name || subTopicId;

    const { subTopic, ...rest } = q;

    return {
      ...rest,
      type: 'mcq',
      test_id: setupData.id,
      subject: setupData.subjectName,
      topic: topicName,
      sub_topic: subTopicName,
    };
  };

  const saveCurrentQuestion = () => {
    if (isQuillEmpty(currentQuestion.question)) {
      toast.error('Please enter a question.');
      return;
    }
    setQuestions(prev => [...prev, buildPayload(currentQuestion)]);
    toast.success('Question added to list');
    const defaultTopic = currentQuestion.topic || testTopics[0]?.id || '';
    const defaultSubTopic = setupData.subTopicsByTopic?.[defaultTopic]?.[0]?.id || '';
    setCurrentQuestion({ ...emptyQuestion, topic: defaultTopic, subTopic: defaultSubTopic });
  };

  const handleCsvButtonClick = () => {
    if (slotsRemaining <= 0) { toast.error('All question slots are already filled.'); return; }
    csvInputRef.current?.click();
  };

  const handleCsvFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const rows = parseCSV(text);
        if (rows.length < 2) { toast.error('CSV appears to be empty or has no data rows.'); return; }
        const header = rows[0].map(h => h.toLowerCase());
        const hasHeader = header.some(h => h.includes('question') || h.includes('option') || h.includes('correct'));
        const dataRows = hasHeader ? rows.slice(1) : rows;
        const defaultTopicId = currentQuestion.topic || testTopics[0]?.id || '';
        const defaultSubTopicId = setupData.subTopicsByTopic?.[defaultTopicId]?.[0]?.id || '';
        
        const defaultTopicName = testTopics.find((t: any) => t.id === defaultTopicId)?.name || defaultTopicId;
        const subTopicsList = setupData.subTopicsByTopic?.[defaultTopicId] as any[];
        const defaultSubTopicName = subTopicsList?.find((s: any) => s.id === defaultSubTopicId)?.name || defaultSubTopicId;

        const parsed: any[] = dataRows
          .filter(row => row.length >= 5 && row[0])
          .map(row => ({
            question: row[0] || '', option1: row[1] || '', option2: row[2] || '',
            option3: row[3] || '', option4: row[4] || '',
            correct_option: mapCorrectAnswer(row[5] || 'A'),
            explanation: row[6] || '', difficulty: 'easy',
            type: 'mcq', test_id: setupData.id, subject: setupData.subjectName,
            topic: defaultTopicName, sub_topic: defaultSubTopicName,
            topicId: defaultTopicId, subTopicId: defaultSubTopicId,
          }));
        if (parsed.length === 0) { toast.error('No valid questions found in CSV.'); return; }
        const trimmed = parsed.length > slotsRemaining;
        setCsvTrimmed(trimmed);
        setCsvPreview(trimmed ? parsed.slice(0, slotsRemaining) : parsed);
        setShowCsvModal(true);
      } catch (err: any) { toast.error('Failed to parse CSV: ' + err.message); }
    };
    reader.readAsText(file);
  };

  const handleCsvImportConfirm = () => {
    const newQuestionsCount = questions.length + csvPreview.length;
    
    if (newQuestionsCount === totalNeeded && csvPreview.length > 0) {
      // Put all but the last imported question into the sidebar
      const lastQ = csvPreview[csvPreview.length - 1];
      const others = csvPreview.slice(0, csvPreview.length - 1);
      
      setQuestions(prev => [...prev, ...others]);
      
      // Load the last imported question into the active editor
      setCurrentQuestion({
        ...emptyQuestion,
        question: lastQ.question,
        option1: lastQ.option1,
        option2: lastQ.option2,
        option3: lastQ.option3,
        option4: lastQ.option4,
        correct_option: lastQ.correct_option,
        explanation: lastQ.explanation,
        difficulty: lastQ.difficulty || 'easy',
        topic: lastQ.topic || '',
        subTopic: lastQ.sub_topic || ''
      });
    } else {
      setQuestions(prev => [...prev, ...csvPreview]);
    }
    
    setShowCsvModal(false);
    setCsvPreview([]);
    toast.success(`${csvPreview.length} question${csvPreview.length !== 1 ? 's' : ''} imported from CSV`);
  };

  const handleNext = async () => {
    let finalQuestions = [...questions];
    if (!isQuillEmpty(currentQuestion.question)) finalQuestions.push(buildPayload(currentQuestion));
    if (finalQuestions.length === 0) { toast.error('Please add at least one question.'); return; }

    // Strip out all frontend-only tracking fields (topicId, subTopicId, subTopic) 
    // so PostgREST doesn't throw a "column not found" error on insert.
    const cleanedQuestions = finalQuestions.map(q => {
      const { topicId, subTopicId, subTopic, ...cleanQ } = q as any;
      return cleanQ;
    });

    try {
      setIsSubmitting(true);
      const res = await api.post('/questions/bulk', { questions: cleanedQuestions });
      if (res.status === 'success') {
        toast.success('Questions saved successfully!');
        sessionStorage.setItem('testQuestions', JSON.stringify(cleanedQuestions));
        navigate('/confirmation');
      } else { toast.error('Failed to save questions: ' + (res.message || 'Unknown error')); }
    } catch (err: any) {
      try {
        const jsonPart = err.message.substring(err.message.indexOf('['));
        const errors = JSON.parse(jsonPart);
        toast.error('Error creating questions: ' + (errors[0]?.msg || err.message));
      } catch { toast.error('Error creating questions: ' + err.message); }
    } finally { setIsSubmitting(false); }
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <MainLayout secondarySidebar={<QuestionSidebar totalQuestions={totalNeeded} addedQuestions={questions.length} />}>
      <div className={styles.container}>
        {showEditModal && (
          <EditTestModal onClose={() => setShowEditModal(false)} onSave={handleSaveModal} initialData={setupData} />
        )}

        <input ref={csvInputRef} type="file" accept=".csv,text/csv" style={{ display: 'none' }} onChange={handleCsvFileChange} />

        {/* CSV Preview Modal */}
        <Modal
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <i className="fa-solid fa-file-csv" style={{ color: '#4f46e5' }} />
              <span>CSV Import Preview</span>
              <span style={{ marginLeft: '0.5rem', fontSize: '0.8rem', fontWeight: 400, color: '#6b7280' }}>
                {csvPreview.length} question{csvPreview.length !== 1 ? 's' : ''} ready to import
              </span>
            </div>
          }
          open={showCsvModal}
          onCancel={() => { setShowCsvModal(false); setCsvPreview([]); }}
          width={900} centered
          okText={`Import ${csvPreview.length} Question${csvPreview.length !== 1 ? 's' : ''}`}
          okButtonProps={{ style: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' } }}
          onOk={handleCsvImportConfirm} cancelText="Cancel"
        >
          {csvTrimmed && (
            <div style={{ marginBottom: '0.75rem', padding: '0.5rem 0.75rem', backgroundColor: '#fef3c7', border: '1px solid #fcd34d', borderRadius: '0.375rem', fontSize: '0.8rem', color: '#92400e', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <i className="fa-solid fa-triangle-exclamation" />
              CSV had more questions than needed. Only the first <strong>{csvPreview.length}</strong> will be imported.
            </div>
          )}
          <Table dataSource={csvPreview} columns={previewColumns} rowKey={(_, i) => String(i)} size="small" scroll={{ x: 900, y: 360 }} pagination={false} />
          <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={downloadTemplate} style={{ fontSize: '0.75rem', color: '#4f46e5', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
              Download CSV template
            </button>
          </div>
        </Modal>

        <div className={styles.mainWrapper}>
          <div className={`${styles.scrollArea} custom-scrollbar`}>
            <div className={styles.contentWrapper}>

              {/* Breadcrumb */}
              <div className={confStyles.breadcrumb}>
                <span className={confStyles.breadcrumbText}>Test creation / Create Test / Chapter Wise</span>
              </div>

              {/* Info card */}
              <div className={confStyles.detailsCard} style={{ marginTop: '1rem', width: '100%', maxWidth: '100%' }}>
                <button className={confStyles.editButton} onClick={() => setShowEditModal(true)}>
                  <EditSvg className={confStyles.sidebarIcon} style={{ width: '1.25rem', height: '1.25rem' }} />
                </button>
                <span className={confStyles.cardTag}>Chapter Wise</span>
                <div className={confStyles.chapterHeader}>
                  <div className={confStyles.chapterIconBox}>
                    <img alt="Chapter Icon" className={confStyles.chapterImg} src={images.chapterStickerLogo} />
                  </div>
                  <h2 className={confStyles.chapterTitle}>{setupData.testName || 'Chapter 1'}</h2>
                  <span className={confStyles.difficultyBadge}>
                    <TagSvg className={confStyles.difficultyIcon} /> {setupData.difficulty || 'Easy'}
                  </span>
                </div>
                <div className={confStyles.infoGrid}>
                  <div className={confStyles.infoLabel}>Subject</div>
                  <div className={confStyles.infoValue}>
                    <span className={confStyles.colon}>:</span>
                    <span className={confStyles.infoTextBold}>{setupData.subjectName || 'English'}</span>
                  </div>
                  <div className={confStyles.infoLabel}>Topic</div>
                  <div className={confStyles.infoValue}>
                    <span className={confStyles.colon}>:</span>
                    <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                      {(Array.isArray(setupData.topicNames) && setupData.topicNames.length > 0
                        ? setupData.topicNames : setupData.topicName ? [setupData.topicName] : ['N/A']
                      ).map((name: string, i: number) => <span key={i} className={confStyles.pill}>{name}</span>)}
                    </span>
                  </div>
                  <div className={confStyles.infoLabel}>Sub Topic</div>
                  <div className={confStyles.infoValue}>
                    <span className={confStyles.colon}>:</span>
                    <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                      {(Array.isArray(setupData.subTopicNames) && setupData.subTopicNames.length > 0
                        ? setupData.subTopicNames : setupData.subTopicName ? [setupData.subTopicName] : ['N/A']
                      ).map((name: string, i: number) => <span key={i} className={confStyles.pill}>{name}</span>)}
                    </span>
                  </div>
                </div>
                <div className={confStyles.statsContainer}>
                  <div className={confStyles.statsBox}>
                    <div className={confStyles.statsItem}><ClockSvg className={confStyles.statsIcon} /> {setupData.duration || '60'} Min</div>
                    <div className={confStyles.statsItem}><InfoCircleSvg className={confStyles.statsIcon} /> {setupData.noOfQuestions || '50'} Q's</div>
                    <div className={confStyles.statsItem}><FileSvg className={confStyles.statsIcon} /> {setupData.correctAnswer && setupData.noOfQuestions ? parseInt(setupData.correctAnswer) * parseInt(setupData.noOfQuestions) : 250} Marks</div>
                  </div>
                </div>
              </div>

              {/* Editor header */}
              <div className={styles.editorHeader}>
                <div>
                  <h3 className={styles.questionTitle}>
                    Question {Math.min(questions.length + 1, totalNeeded)}
                    <span className={styles.questionCount}>/{setupData.noOfQuestions || 50}</span>
                  </h3>
                  <button className={styles.deleteEdits} onClick={() => handleQuestionChange('question', '')}>
                    <DeleteSvg className={styles.deleteSvg} /> Delete All Edits
                  </button>
                </div>
                <div className={styles.editorActions}>
                  <button className={styles.editorActionBtn}><PlusSvg /> MCQ</button>
                  <div style={{ display: 'flex', gap: '0.375rem' }}>
                    <button className={styles.editorActionBtn} onClick={handleCsvButtonClick} title="Import questions from CSV" disabled={slotsRemaining <= 0}>
                      <i className="fa-solid fa-upload" style={{ fontSize: '0.75rem' }} /> CSV
                    </button>
                    <button className={styles.editorActionBtn} onClick={downloadTemplate} title="Download CSV template" style={{ padding: '0.375rem 0.5rem' }}>
                      <DownloadSvg />
                    </button>
                  </div>
                </div>
              </div>

              {/* ── Question rich-text editor ── */}
              <div className={`${styles.mainInputBox} ${styles.questionEditor}`}>
                <ReactQuill
                  theme="snow"
                  value={currentQuestion.question}
                  onChange={(html) => handleQuestionChange('question', html)}
                  modules={questionModules}
                  formats={questionFormats}
                  placeholder="Type your question here…"
                />
              </div>

              {/* Options */}
              <div>
                <h4 className={styles.sectionTitle}>Type the options below and select the correct one</h4>
                <div className={styles.optionsContainer}>
                  {[1, 2, 3, 4].map(opt => (
                    <div key={opt} className={styles.optionItem}>
                      <input type="radio" name="correct_option" value={`option${opt}`}
                        checked={currentQuestion.correct_option === `option${opt}`}
                        onChange={(e) => handleQuestionChange('correct_option', e.target.value)}
                        style={{ marginRight: '10px', cursor: 'pointer' }}
                      />
                      <div className={styles.optionInputWrap}>
                        <input className={styles.optionInput} placeholder={`Type Option ${opt} here`} type="text"
                          value={(currentQuestion as any)[`option${opt}`]}
                          onChange={(e) => handleQuestionChange(`option${opt}`, e.target.value)}
                        />
                        <button className={styles.trashBtn} style={{ position: 'static' }} onClick={() => handleQuestionChange(`option${opt}`, '')}>
                          <DeleteSvg className={styles.deleteSvg} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Solution rich-text editor ── */}
              <div>
                <h4 className={styles.sectionTitle}>Add Solution</h4>
                <div className={`${styles.solutionBox} ${styles.solutionEditor}`}>
                  <ReactQuill
                    theme="snow"
                    value={currentQuestion.explanation}
                    onChange={(html) => handleQuestionChange('explanation', html)}
                    placeholder="Type solution / explanation here…"
                  />
                </div>
              </div>

              {/* Question settings */}
              <div className={styles.settingsSection}>
                <h4 className={styles.sectionTitle} style={{ marginBottom: 0 }}>Question settings</h4>

                {/* Difficulty */}
                <div>
                  <label className={styles.settingsLabel}>Level of Difficulty</label>
                  <div className={styles.settingsSelectWrap}>
                    <select className={styles.settingsSelect} value={currentQuestion.difficulty} onChange={(e) => handleQuestionChange('difficulty', e.target.value)}>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                    <div className={styles.settingsSelectIcon}><i className="fa-solid fa-chevron-down text-xs"></i></div>
                  </div>
                </div>

                {/* Topic + SubTopic per question */}
                <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <label className={styles.settingsLabel}>
                      Topic
                      {singleTopic && <span style={{ marginLeft: '0.4rem', fontSize: '0.7rem', color: '#6b7280', fontWeight: 400 }}>(auto-selected)</span>}
                    </label>
                    {testTopics.length === 0 ? (
                      <input className={styles.settingsSelect} value="N/A" disabled style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed', width: '100%' }} />
                    ) : (
                      <div className={styles.settingsSelectWrap}>
                        <select className={styles.settingsSelect} value={currentQuestion.topic} onChange={(e) => handleTopicChange(e.target.value)} disabled={singleTopic} style={singleTopic ? { backgroundColor: '#f1f5f9', cursor: 'not-allowed' } : {}}>
                          {testTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                        {!singleTopic && <div className={styles.settingsSelectIcon}><i className="fa-solid fa-chevron-down text-xs"></i></div>}
                      </div>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className={styles.settingsLabel}>
                      Sub Topic
                      {singleSubTopic && <span style={{ marginLeft: '0.4rem', fontSize: '0.7rem', color: '#6b7280', fontWeight: 400 }}>(auto-selected)</span>}
                    </label>
                    {availableSubTopics.length === 0 ? (
                      <input className={styles.settingsSelect} value="N/A" disabled style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed', width: '100%' }} />
                    ) : (
                      <div className={styles.settingsSelectWrap}>
                        <select className={styles.settingsSelect} value={currentQuestion.subTopic} onChange={(e) => handleQuestionChange('subTopic', e.target.value)} disabled={singleSubTopic} style={singleSubTopic ? { backgroundColor: '#f1f5f9', cursor: 'not-allowed' } : {}}>
                          {availableSubTopics.map(st => <option key={st.id} value={st.id}>{st.name}</option>)}
                        </select>
                        {!singleSubTopic && <div className={styles.settingsSelectIcon}><i className="fa-solid fa-chevron-down text-xs"></i></div>}
                      </div>
                    )}
                  </div>
                </div>

                {/* Add Question */}
                <div style={{ display: 'flex', alignItems: 'flex-end', marginTop: '1rem' }}>
                  <button
                    onClick={saveCurrentQuestion}
                    disabled={questions.length >= totalNeeded - 1}
                    style={{
                      padding: '0.625rem 2rem', borderRadius: '0.5rem',
                      backgroundColor: questions.length >= totalNeeded - 1 ? '#9ca3af' : '#1E1B4B',
                      color: 'white', fontWeight: '600', fontSize: '0.875rem',
                      cursor: questions.length >= totalNeeded - 1 ? 'not-allowed' : 'pointer',
                      border: 'none', marginLeft: 'auto',
                    }}
                  >
                    Add Question
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className={styles.footerActions}>
                <button onClick={() => navigate('/dashboard')} className={styles.exitBtn}>Exit Test Creation</button>
                <button
                  onClick={handleNext}
                  className={styles.nextBtn}
                  disabled={isSubmitting || (questions.length + (!isQuillEmpty(currentQuestion.question) ? 1 : 0) < totalNeeded)}
                >
                  {isSubmitting ? 'Saving...' : 'Next'}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
