import React, { useState, useEffect } from 'react';
import styles from './ConfirmationScreen.module.css';
import { MainLayout } from '../../components/layout/MainLayout/MainLayout';
import { QuestionSidebar } from '../../components/layout/QuestionSidebar/QuestionSidebar';
import {
  CheckCircleSvg, ChevronRightSvg, EditSvg, TagSvg,
  ClockSvg, InfoCircleSvg, FileSvg
} from '../../data/svgData';
import { images } from '../../data/imageData';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import { Modal, Descriptions, Button } from 'antd';

type PublishTab = 'publish-now' | 'schedule-publish';

export const ConfirmationScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<PublishTab>('publish-now');
  const [setupData, setSetupData] = useState<any>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState('Custom Duration');
  const [testQuestions, setTestQuestions] = useState<any[]>([]);
  const [viewingQuestionIndex, setViewingQuestionIndex] = useState<number | null>(null);

  useEffect(() => {
    const data = sessionStorage.getItem('testSetupData');
    if (!data) {
      navigate('/chapter-wise');
    } else {
      setSetupData(JSON.parse(data));
    }
    const questionsData = sessionStorage.getItem('testQuestions');
    if (questionsData) {
      setTestQuestions(JSON.parse(questionsData));
    }
  }, [navigate]);

  if (!setupData) return null;

  const handlePublish = async () => {
    if (!setupData.id) {
      toast.error('Test ID missing. Please recreate the test.');
      return;
    }

    try {
      setIsPublishing(true);
      const res = await api.put(`/tests/${setupData.id}`, { status: 'live' });
      
      if (res.status === 'success') {
        toast.success('Test published successfully!');
        sessionStorage.removeItem('testSetupData');
        sessionStorage.removeItem('testQuestions');
        navigate('/dashboard');
      } else {
        toast.error('Failed to publish test: ' + (res.message || 'Unknown error'));
      }
    } catch (err: any) {
      console.error('Publish error:', err);
      toast.error('Error publishing test: ' + err.message);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <MainLayout 
      secondarySidebar={
        <QuestionSidebar 
          totalQuestions={parseInt(setupData.noOfQuestions) || 50} 
          addedQuestions={parseInt(setupData.noOfQuestions) || 50} 
          onQuestionClick={(index) => setViewingQuestionIndex(index)}
        />
      }
    >
      <div className={styles.mainContainer}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <span className={styles.breadcrumbText}>Test creation</span>
        </div>

        {/* Status Header */}
        <div className={styles.statusHeader}>
          <h1 className={styles.pageTitle}>Test created</h1>
          <div className={styles.statusBadge}>
            <CheckCircleSvg className={styles.questionIcon} />
            <span className={styles.statusBadgeText}>Questions Added</span>
          </div>
        </div>

        {/* Details Card */}
        <div className={styles.detailsCard}>
          <button className={styles.editButton} onClick={() => navigate('/test-creation')}>
            <EditSvg className={styles.sidebarIcon} style={{ width: '1.25rem', height: '1.25rem' }} />
          </button>
          
          <span className={styles.cardTag}>Chapter Wise</span>
          
          <div className={styles.chapterHeader}>
            <div className={styles.chapterIconBox}>
              <img alt="Chapter Icon" className={styles.chapterImg} src={images.chapterStickerLogo} />
            </div>
            <h2 className={styles.chapterTitle}>{setupData.testName || 'Chapter 1'}</h2>
            <span className={styles.difficultyBadge}>
              <TagSvg className={styles.difficultyIcon} /> {setupData.difficulty || 'Easy'}
            </span>
          </div>

          <div className={styles.infoGrid}>
            <div className={styles.infoLabel}>Subject</div>
            <div className={styles.infoValue}>
              <span className={styles.colon}>:</span>
              <span className={styles.infoTextBold}>{setupData.subjectName || 'English'}</span>
            </div>

            <div className={styles.infoLabel}>Topic</div>
            <div className={styles.infoValue}>
              <span className={styles.colon}>:</span>
              <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                {(Array.isArray(setupData.topicNames) && setupData.topicNames.length > 0
                  ? setupData.topicNames
                  : setupData.topicName ? [setupData.topicName] : ['N/A']
                ).map((name: string, i: number) => (
                  <span key={i} className={styles.pill}>{name}</span>
                ))}
              </span>
            </div>

            <div className={styles.infoLabel}>Sub Topic</div>
            <div className={styles.infoValue}>
              <span className={styles.colon}>:</span>
              <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                {(Array.isArray(setupData.subTopicNames) && setupData.subTopicNames.length > 0
                  ? setupData.subTopicNames
                  : setupData.subTopicName ? [setupData.subTopicName] : ['N/A']
                ).map((name: string, i: number) => (
                  <span key={i} className={styles.pill}>{name}</span>
                ))}
              </span>
            </div>
          </div>

          <div className={styles.statsContainer}>
            <div className={styles.statsBox}>
              <div className={styles.statsItem}>
                <ClockSvg className={styles.statsIcon} /> {setupData.duration || '60'} Min
              </div>
              <div className={styles.statsItem}>
                <InfoCircleSvg className={styles.statsIcon} /> {setupData.noOfQuestions || '50'} Q's
              </div>
              <div className={styles.statsItem}>
                <FileSvg className={styles.statsIcon} /> {setupData.correctAnswer && setupData.noOfQuestions ? parseInt(setupData.correctAnswer) * parseInt(setupData.noOfQuestions) : 250} Marks
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={activeTab === 'publish-now' ? styles.tabActive : styles.tabInactive}
            onClick={() => setActiveTab('publish-now')}
          >
            Publish Now
          </button>
          <button
            className={activeTab === 'schedule-publish' ? styles.tabActive : styles.tabInactive}
            onClick={() => setActiveTab('schedule-publish')}
          >
            Schedule Publish
          </button>
        </div>

        {/* Live Until Section */}
        {activeTab === 'schedule-publish' ? (
          <div className={styles.liveSection}>

            <h3 className={styles.liveTitle}>Schedule Publish</h3>
            <p className={styles.liveDesc}>Set the date and time when this test will go live.</p>
            <div className={styles.dateTimeRow}>
                <input type="date" className={styles.inputField} />
                <input type="time" className={styles.inputField} />
            </div>

            <h3 className={styles.liveTitle}>Live Until</h3>
            <p className={styles.liveDesc}>Choose how long this test should remain available on the platform.</p>

            <div className={styles.radioGrid}>
              {["Always Available", "3 Weeks", "1 Week", "1 Month", "2 Weeks"].map((opt) => (
                <label key={opt} className={styles.radioLabel}>
                  <input 
                    type="radio" 
                    name="duration" 
                    className={styles.radioInput} 
                    checked={selectedDuration === opt}
                    onChange={() => setSelectedDuration(opt)}
                  />
                  <span className={styles.radioText}>{opt}</span>
                </label>
              ))}
              <label className={styles.radioLabel}>
                <input 
                  type="radio" 
                  name="duration" 
                  className={styles.radioInput} 
                  checked={selectedDuration === "Custom Duration"}
                  onChange={() => setSelectedDuration("Custom Duration")}
                />
                <span className={styles.radioText}>Custom Duration</span>
              </label>
            </div>

            {selectedDuration === "Custom Duration" && (
              <div className={styles.dateTimeRowBottom}>
                <input type="date" className={styles.inputField} />
                <input type="time" className={styles.inputField} />
              </div>
            )}

          </div>
        ) : (
          <div className={styles.liveSection}>

            <h3 className={styles.liveTitle}>Live Until</h3>
            <p className={styles.liveDesc}>Choose how long this test should remain available on the platform.</p>

            <div className={styles.radioGrid}>
              {["Always Available", "3 Weeks", "1 Week", "1 Month", "2 Weeks"].map((opt) => (
                <label key={opt} className={styles.radioLabel}>
                  <input 
                    type="radio" 
                    name="duration" 
                    className={styles.radioInput} 
                    checked={selectedDuration === opt}
                    onChange={() => setSelectedDuration(opt)}
                  />
                  <span className={styles.radioText}>{opt}</span>
                </label>
              ))}
              <label className={styles.radioLabel}>
                <input 
                  type="radio" 
                  name="duration" 
                  className={styles.radioInput} 
                  checked={selectedDuration === "Custom Duration"}
                  onChange={() => setSelectedDuration("Custom Duration")}
                />
                <span className={styles.radioText}>Custom Duration</span>
              </label>
            </div>

            {selectedDuration === "Custom Duration" && (
              <div className={styles.dateTimeRowBottom}>
                <input type="date" className={styles.inputField} />
                <input type="time" className={styles.inputField} />
              </div>
            )}

          </div>
        )}


      <div className={styles.bottomActions}>
        <div className={styles.bottomActionsInner}>
          <button className={styles.cancelBtn} onClick={() => navigate('/dashboard')}>Cancel</button>
          <button className={styles.confirmBtn} onClick={handlePublish} disabled={isPublishing}>
            {isPublishing ? 'Publishing...' : 'Confirm'}
          </button>
        </div>
      </div>
      </div>

      <Modal
        title={`Question ${viewingQuestionIndex !== null ? viewingQuestionIndex + 1 : ''} Details`}
        open={viewingQuestionIndex !== null}
        onCancel={() => setViewingQuestionIndex(null)}
        footer={[
          <Button key="close" onClick={() => setViewingQuestionIndex(null)}>
            Close
          </Button>,
        ]}
        width={700}
        centered
      >
        {viewingQuestionIndex !== null && testQuestions[viewingQuestionIndex] && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Question Text">
              <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: testQuestions[viewingQuestionIndex].question }} />
            </Descriptions.Item>
            <Descriptions.Item label="Option 1">
              <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: testQuestions[viewingQuestionIndex].option1 }} />
            </Descriptions.Item>
            <Descriptions.Item label="Option 2">
              <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: testQuestions[viewingQuestionIndex].option2 }} />
            </Descriptions.Item>
            <Descriptions.Item label="Option 3">
              <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: testQuestions[viewingQuestionIndex].option3 }} />
            </Descriptions.Item>
            <Descriptions.Item label="Option 4">
              <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: testQuestions[viewingQuestionIndex].option4 }} />
            </Descriptions.Item>
            <Descriptions.Item label="Correct Option">
              {testQuestions[viewingQuestionIndex].correct_option}
            </Descriptions.Item>
            {testQuestions[viewingQuestionIndex].explanation && (
              <Descriptions.Item label="Solution/Explanation">
                <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: testQuestions[viewingQuestionIndex].explanation }} />
              </Descriptions.Item>
            )}
            <Descriptions.Item label="Difficulty">
              <span style={{ textTransform: 'capitalize' }}>
                {testQuestions[viewingQuestionIndex].difficulty || 'N/A'}
              </span>
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>

    </MainLayout>
  );
};
