import React, { useState, useEffect } from 'react';
import styles from './EditTestModal.module.css';
import { ChevronDownSvg } from '../../data/svgData';
import { Modal, Select } from 'antd';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

interface EditTestModalProps {
  onClose: () => void;
  onSave: (data: any) => void;
  initialData: any;
}

export const EditTestModal: React.FC<EditTestModalProps> = ({ onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState(initialData || {});

  // Lists for dropdowns
  const [subjects, setSubjects] = useState<any[]>([]);
  const [topics, setTopics] = useState<any[]>([]);
  const [subTopics, setSubTopics] = useState<any[]>([]);

  // Multi-select values (normalize from initialData)
  const [selectedTopics, setSelectedTopics] = useState<string[]>(
    Array.isArray(initialData?.topics) ? initialData.topics :
    initialData?.topic ? [initialData.topic] : []
  );
  const [selectedSubTopics, setSelectedSubTopics] = useState<string[]>(
    Array.isArray(initialData?.subTopics) ? initialData.subTopics :
    initialData?.subTopic ? [initialData.subTopic] : []
  );

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  // Fetch subjects on mount
  useEffect(() => {
    fetchSubjects();
  }, []);

  // When subject is set, fetch its topics
  useEffect(() => {
    if (formData.subject) {
      fetchTopics(formData.subject);
    }
  }, [formData.subject]);

  // When selected topics change, fetch subtopics for all of them
  useEffect(() => {
    if (selectedTopics.length > 0) {
      fetchSubTopicsForTopics(selectedTopics);
    } else {
      setSubTopics([]);
    }
  }, [selectedTopics]);

  const fetchSubjects = async () => {
    try {
      const res = await api.get('/subjects');
      if (res.status === 'success') setSubjects(res.data);
    } catch (err: any) {
      console.error('Failed to fetch subjects:', err);
    }
  };

  const fetchTopics = async (subjectId: string) => {
    try {
      const res = await api.get(`/topics/subject/${subjectId}`);
      setTopics(res.data || []);
    } catch (err: any) {
      console.error('Failed to fetch topics:', err);
    }
  };

  const fetchSubTopicsForTopics = async (topicIds: string[]) => {
    try {
      const results = await Promise.all(
        topicIds.map(id => api.get(`/sub-topics/topic/${id}`))
      );
      const all = results.flatMap((r: any) => r.data || []);
      const unique = Array.from(new Map(all.map((st: any) => [st.id, st])).values()) as any[];
      setSubTopics(unique);
    } catch (err: any) {
      console.error('Failed to fetch sub-topics:', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'subject') {
      // Reset topics and subtopics when subject changes
      setSelectedTopics([]);
      setSelectedSubTopics([]);
      setTopics([]);
      setSubTopics([]);
    }
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleTopicsChange = (selected: string[]) => {
    setSelectedTopics(selected);
    // Reset subtopics when topics change
    setSelectedSubTopics([]);
  };

  const handleSubTopicsChange = (selected: string[]) => {
    setSelectedSubTopics(selected);
  };

  const handleDifficultyChange = (level: string) => {
    setFormData((prev: any) => ({ ...prev, difficulty: level }));
  };

  const handleSave = () => {
    const topicNames = selectedTopics
      .map(id => topics.find((t: any) => t.id === id)?.name || '')
      .filter(Boolean);
    const subTopicNames = selectedSubTopics
      .map(id => subTopics.find((st: any) => st.id === id)?.name || '')
      .filter(Boolean);

    onSave({
      ...formData,
      topics: selectedTopics,
      subTopics: selectedSubTopics,
      topicNames,
      subTopicNames,
      // Keep legacy fields for backwards compat
      topic: selectedTopics[0] || '',
      subTopic: selectedSubTopics[0] || '',
    });
  };

  return (
    <Modal
      open={true}
      onCancel={onClose}
      footer={null}
      closable={false}
      width="100%"
      style={{ maxWidth: '64rem' }}
      className="custom-edit-modal"
      styles={{ body: { padding: 0, backgroundColor: 'transparent' }, content: { padding: 0, backgroundColor: 'transparent', boxShadow: 'none' } }}
      centered
    >
      <div className={styles.modalBox}>
        {/* Header */}
        <header className={styles.header}>
          <h2 className={styles.headerTitle}>Edit Test creation</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg className={styles.closeIcon} fill="currentColor" viewBox="0 0 20 20">
              <path clipRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" fillRule="evenodd"></path>
            </svg>
          </button>
        </header>

        {/* Body */}
        <main className={styles.body}>
          {/* Tabs */}
          <div className={styles.tabsGroup}>
            <button className={`${styles.tabBtn} ${styles.tabBtnActive}`}>Chapter Wise</button>
            <button className={styles.tabBtn}>PYQ</button>
            <button className={styles.tabBtn}>Mock Test</button>
          </div>

          {/* Form Grid */}
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Subject</label>
              <div className={styles.inputWrap}>
                <select
                  className={`${styles.input} ${styles.selectInput}`}
                  name="subject"
                  value={formData.subject || ''}
                  onChange={handleChange}
                >
                  <option disabled value="">Choose from Drop-down</option>
                  {subjects.map((s: any) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
                <div className={styles.selectIconWrap}>
                  <ChevronDownSvg style={{ width: '1rem', height: '1rem' }} />
                </div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Name of Test</label>
              <input className={`${styles.input} ${styles.textInput}`} name="testName" value={formData.testName || ''} onChange={handleChange} placeholder="Enter name of Test" type="text" />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Topic</label>
              <Select
                mode="multiple"
                value={selectedTopics}
                onChange={handleTopicsChange}
                options={topics.map((t: any) => ({ value: t.id, label: t.name }))}
                placeholder="Choose from Drop-down"
                disabled={!formData.subject}
                style={{ width: '100%' }}
                className={styles.antSelect}
                maxTagCount="responsive"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Sub Topic</label>
              <Select
                mode="multiple"
                value={selectedSubTopics}
                onChange={handleSubTopicsChange}
                options={subTopics.map((st: any) => ({ value: st.id, label: st.name }))}
                placeholder="Choose from Drop-down"
                disabled={!selectedTopics.length}
                style={{ width: '100%' }}
                className={styles.antSelect}
                maxTagCount="responsive"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Duration (Minutes)</label>
              <input className={`${styles.input} ${styles.textInput}`} name="duration" value={formData.duration || ''} onChange={handleChange} placeholder="Enter the time" type="number" />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Test Difficulty Level</label>
              <div className={styles.difficultyGroup}>
                {['Easy', 'Medium', 'Difficult'].map((level) => (
                  <label key={level} className={styles.radioItem}>
                    <input
                      type="radio"
                      name="difficulty"
                      checked={formData.difficulty === level}
                      onChange={() => handleDifficultyChange(level)}
                      className={styles.radioCustom}
                    />
                    <span className={styles.radioLabel}>{level}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Marking Scheme */}
          <div className={styles.markingSection}>
            <h3 className={styles.markingTitle}>Marking Scheme:</h3>
            <div className={styles.markingFlex}>

              <div className={`${styles.formGroup} ${styles.w28}`}>
                <label className={styles.label}>Wrong Answer</label>
                <div className={styles.markInputWrap}>
                  <input className={styles.markInput} name="wrongAnswer" value={formData.wrongAnswer || ''} onChange={handleChange} type="text" />
                  <div className={styles.stepperWrap}>
                    <button type="button" className={styles.stepperBtn}>
                      <ChevronDownSvg style={{ transform: 'rotate(180deg)' }} className={styles.stepperIcon} />
                    </button>
                    <button type="button" className={`${styles.stepperBtn} ${styles.stepperBtnDown}`}>
                      <ChevronDownSvg className={styles.stepperIcon} />
                    </button>
                  </div>
                </div>
              </div>

              <div className={`${styles.formGroup} ${styles.w28}`}>
                <label className={styles.label}>Unattempted</label>
                <div className={styles.markInputWrap}>
                  <input className={styles.markInput} name="unattempted" value={formData.unattempted || ''} onChange={handleChange} type="text" />
                  <div className={styles.stepperWrap}>
                    <button type="button" className={styles.stepperBtn}>
                      <ChevronDownSvg style={{ transform: 'rotate(180deg)' }} className={styles.stepperIcon} />
                    </button>
                    <button type="button" className={`${styles.stepperBtn} ${styles.stepperBtnDown}`}>
                      <ChevronDownSvg className={styles.stepperIcon} />
                    </button>
                  </div>
                </div>
              </div>

              <div className={`${styles.formGroup} ${styles.w28}`}>
                <label className={styles.label}>Correct Answer</label>
                <div className={styles.markInputWrap}>
                  <input className={styles.markInput} name="correctAnswer" value={formData.correctAnswer || ''} onChange={handleChange} type="text" />
                  <div className={styles.stepperWrap}>
                    <button type="button" className={styles.stepperBtn}>
                      <ChevronDownSvg style={{ transform: 'rotate(180deg)' }} className={styles.stepperIcon} />
                    </button>
                    <button type="button" className={`${styles.stepperBtn} ${styles.stepperBtnDown}`}>
                      <ChevronDownSvg className={styles.stepperIcon} />
                    </button>
                  </div>
                </div>
              </div>

              <div className={styles.spacer}></div>

              <div className={`${styles.formGroup} ${styles.w48}`}>
                <label className={styles.label}>No of Questions</label>
                <input className={`${styles.input} ${styles.textInput}`} name="noOfQuestions" value={formData.noOfQuestions || ''} onChange={handleChange} placeholder="Ex: 50" type="number" />
              </div>

              <div className={`${styles.formGroup} ${styles.w48}`}>
                <label className={styles.label} style={{ color: 'var(--color-gray-300)' }}>Total Marks</label>
                <input className={`${styles.input} ${styles.textInput} ${styles.disabledInput}`} disabled placeholder="Ex: 250 Marks" type="text" />
              </div>

            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className={styles.footer}>
          <button type="button" className={styles.btnCancel} onClick={onClose}>Cancel</button>
          <button type="button" className={styles.btnSave} onClick={handleSave}>Save</button>
        </footer>
      </div>
    </Modal>
  );
};
