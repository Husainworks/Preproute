import React, { useState, useEffect } from 'react';
import styles from './ChapterWiseSetup.module.css';
import { useNavigate } from 'react-router-dom';
import { ChevronDownSvg, ChevronRightSvg } from '../../data/svgData';
import { MainLayout } from '../../components/layout/MainLayout/MainLayout';
import { SecondarySidebar } from '../../components/layout/SecondarySidebar/SecondarySidebar';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import { Select } from 'antd';

export const ChapterWiseSetup: React.FC = () => {
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    subject: '',
    testName: '',
    topics: [] as string[],
    subTopics: [] as string[],
    duration: '',
    difficulty: 'Easy',
    wrongAnswer: '-1',
    unattempted: '0',
    correctAnswer: '4',
    noOfQuestions: ''
  });

  const [subjects, setSubjects] = useState<any[]>([]);
  const [topics, setTopics] = useState<any[]>([]);
  const [subTopics, setSubTopics] = useState<any[]>([]);
  const [subTopicsByTopic, setSubTopicsByTopic] = useState<Record<string, any[]>>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await api.get('/subjects');
      if (res.status === 'success') setSubjects(res.data);
    } catch (err: any) {
      console.error('Failed to fetch subjects:', err);
      toast.error('Failed to fetch subjects: ' + err.message);
    }
  };

  const fetchTopics = async (subjectId: string) => {
    try {
      const res = await api.get(`/topics/subject/${subjectId}`);
      const fetchedTopics = res.data || [];
      setTopics(fetchedTopics);
      if (fetchedTopics.length === 0) {
        setSubTopics([]);
      }
    } catch (err: any) {
      console.error('Failed to fetch topics:', err);
      toast.error('Failed to fetch topics: ' + err.message);
    }
  };

  const fetchSubTopicsForTopics = async (topicIds: string[]) => {
    if (topicIds.length === 0) {
      setSubTopics([]);
      setSubTopicsByTopic({});
      return;
    }
    try {
      const results = await Promise.all(
        topicIds.map(id => api.get(`/sub-topics/topic/${id}`))
      );
      // Build per-topic mapping
      const byTopic: Record<string, any[]> = {};
      topicIds.forEach((id, i) => {
        byTopic[id] = results[i].data || [];
      });
      setSubTopicsByTopic(byTopic);
      // Flat deduplicated list for the form display
      const all = Object.values(byTopic).flat();
      const unique = Array.from(new Map(all.map((st: any) => [st.id, st])).values()) as any[];
      setSubTopics(unique);
    } catch (err: any) {
      console.error('Failed to fetch sub-topics:', err);
      toast.error('Failed to fetch sub-topics: ' + err.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'subject') {
      setTopics([]);
      setSubTopics([]);
      setFormData(prev => ({ ...prev, subject: value, topics: [], subTopics: [] }));
      if (value) fetchTopics(value);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleTopicsChange = (selected: string[]) => {
    // Reset subtopics when topics change
    setFormData(prev => ({ ...prev, topics: selected, subTopics: [] }));
    fetchSubTopicsForTopics(selected);
  };

  const handleSubTopicsChange = (selected: string[]) => {
    setFormData(prev => ({ ...prev, subTopics: selected }));
  };

  const handleDifficultyChange = (level: string) => {
    setFormData(prev => ({ ...prev, difficulty: level }));
  };

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        name: formData.testName,
        type: 'mock',
        subject: formData.subject,
        topics: formData.topics,
        sub_topics: formData.subTopics,
        correct_marks: parseInt(formData.correctAnswer),
        wrong_marks: parseInt(formData.wrongAnswer),
        unattempt_marks: parseInt(formData.unattempted),
        difficulty: formData.difficulty.toLowerCase(),
        total_time: parseInt(formData.duration),
        total_marks: parseInt(formData.correctAnswer) * parseInt(formData.noOfQuestions),
        total_questions: parseInt(formData.noOfQuestions),
        status: 'draft'
      };

      const res = await api.post('/tests', payload);

      if (res.status === 'success' && res.data) {
        const selectedSubject = subjects.find(s => s.id === formData.subject);
        const topicNames = formData.topics
          .map(id => topics.find(t => t.id === id)?.name || '')
          .filter(Boolean);
        const subTopicNames = formData.subTopics
          .map(id => subTopics.find(st => st.id === id)?.name || '')
          .filter(Boolean);

        sessionStorage.setItem('testSetupData', JSON.stringify({
          ...formData,
          id: res.data.id,
          subjectName: selectedSubject?.name || '',
          topicNames,
          subTopicNames,
          subTopicsByTopic, // per-topic subtopic mapping for question-level selection
        }));

        toast.success('Test drafted successfully!');
        navigate('/test-creation');
      } else {
        toast.error('Failed to create test: ' + (res.message || 'Unknown error'));
      }
    } catch (err: any) {
      try {
        const jsonPart = err.message.substring(err.message.indexOf('['));
        const errors = JSON.parse(jsonPart);
        const msg = errors[0]?.msg;
        console.error('Test creation error:', err);
        toast.error('Error creating test: ' + msg);
      } catch {
        toast.error('Error creating test: ' + err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainLayout secondarySidebar={<SecondarySidebar />} hidePrimarySidebar={true}>
      <div className={styles.container}>
        <div className={`${styles.scrollContent} custom-scrollbar`}>
          <div className={styles.contentInner}>
            {/* Breadcrumbs */}
            <nav className={styles.breadcrumb}>
              <ol className={styles.bcList}>
                <li><a href="#" className={styles.bcLink}>Test Creation</a></li>
                <li><ChevronRightSvg className={styles.bcIcon} /></li>
                <li><a href="#" className={styles.bcLink}>Create Test</a></li>
                <li><ChevronRightSvg className={styles.bcIcon} /></li>
                <li><span className={styles.bcCurrent}>Chapter Wise</span></li>
              </ol>
            </nav>

            {/* Tabs */}
            <div className={styles.tabsGroup}>
              <button type="button" className={`${styles.tabBtn} ${styles.tabBtnActive}`}>Chapter Wise</button>
              <button type="button" className={styles.tabBtn}>PYQ</button>
              <button type="button" className={styles.tabBtn}>Mock Test</button>
            </div>

            {/* Form */}
            <form className={styles.formContainer} onSubmit={handleNext}>
              <div className={styles.formGrid}>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Subject</label>
                  <div className={styles.inputWrap}>
                    <select className={styles.selectInput} name="subject" value={formData.subject} onChange={handleChange} required>
                      <option disabled value="">Choose from Drop-down</option>
                      {subjects.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                    <div className={styles.selectIconWrap}>
                      <ChevronDownSvg style={{ width: '1rem', height: '1rem' }} />
                    </div>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Name of Test</label>
                  <input className={styles.textInput} name="testName" value={formData.testName} onChange={handleChange} placeholder="Enter name of Test" type="text" required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Topic</label>
                  <Select
                    mode="multiple"
                    value={formData.topics}
                    onChange={handleTopicsChange}
                    options={topics.map(t => ({ value: t.id, label: t.name }))}
                    placeholder="Choose from Drop-down"
                    disabled={!formData.subject}
                    style={{ width: '100%' }}
                    className={styles.antSelect}
                    maxTagCount="responsive"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Sub Topic</label>
                  <Select
                    mode="multiple"
                    value={formData.subTopics}
                    onChange={handleSubTopicsChange}
                    options={subTopics.map(st => ({ value: st.id, label: st.name }))}
                    placeholder="Choose from Drop-down"
                    disabled={!formData.topics.length}
                    style={{ width: '100%' }}
                    className={styles.antSelect}
                    maxTagCount="responsive"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Duration (Minutes)</label>
                  <input className={styles.textInput} name="duration" value={formData.duration} onChange={handleChange} placeholder="Enter the time" type="number" min="1" required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel} style={{marginBottom: '1rem'}}>Test Difficulty Level</label>
                  <div className={styles.radioGroup}>
                    {['Easy', 'Medium', 'Difficult'].map((level) => (
                      <label key={level} className={styles.radioItem}>
                        <input
                          type="radio"
                          name="difficulty"
                          checked={formData.difficulty === level}
                          onChange={() => handleDifficultyChange(level)}
                          className={styles.radioInput}
                        />
                        <span className={styles.radioLabel}>{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

              </div>

              {/* Marking Scheme */}
              <div className={styles.markingScheme}>
                <h3 className={styles.markingTitle}>Marking Scheme:</h3>
                <div className={styles.markingGrid}>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Wrong Answer</label>
                    <div className={styles.inputWrap}>
                      <input className={`${styles.textInput} ${styles.stepperInput}`} name="wrongAnswer" value={formData.wrongAnswer} onChange={handleChange} type="number" required />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Unattempted</label>
                    <div className={styles.inputWrap}>
                      <input className={`${styles.textInput} ${styles.stepperInput}`} name="unattempted" value={formData.unattempted} onChange={handleChange} type="number" required />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Correct Answer</label>
                    <div className={styles.inputWrap}>
                      <input className={`${styles.textInput} ${styles.stepperInput}`} name="correctAnswer" value={formData.correctAnswer} onChange={handleChange} type="number" required />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>No of Questions</label>
                    <input className={styles.textInput} name="noOfQuestions" value={formData.noOfQuestions} onChange={handleChange} placeholder="Ex: 50" type="number" min="1" required />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel} style={{color: 'var(--color-gray-400)'}}>Total Marks</label>
                    <input className={`${styles.textInput} ${styles.disabledInput}`} value={formData.correctAnswer && formData.noOfQuestions ? parseInt(formData.correctAnswer) * parseInt(formData.noOfQuestions) : ''} disabled placeholder="Ex: 250 Marks" type="text" />
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div className={styles.actionFooter}>
                <button type="button" onClick={() => navigate('/dashboard')} className={styles.btnCancel}>Cancel</button>
                <button type="submit" className={styles.btnNext} disabled={isLoading}>
                  {isLoading ? 'Creating...' : 'Next'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
