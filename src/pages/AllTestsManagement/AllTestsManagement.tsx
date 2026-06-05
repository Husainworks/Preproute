import React, { useState, useEffect } from 'react';
import styles from './AllTestsManagement.module.css';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../../components/layout/MainLayout/MainLayout';
import { SecondarySidebar } from '../../components/layout/SecondarySidebar/SecondarySidebar';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import { Table, Input, Select, Button, Space, Modal, Descriptions, Tabs, Spin, Tag } from 'antd';
import { SearchOutlined, EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { EditTestModal } from '../EditTestModal/EditTestModal';

const { Option } = Select;
const { TabPane } = Tabs;

export const AllTestsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [tests, setTests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTest, setEditingTest] = useState<any>(null);
  
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewingTest, setViewingTest] = useState<any>(null);
  const [testQuestions, setTestQuestions] = useState<any[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  // Filters
  const [searchText, setSearchText] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Subjects list for filter dropdown
  const [subjects, setSubjects] = useState<string[]>([]);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/tests');
      if (res.status === 'success' && res.data) {
        setTests(res.data);
        
        // Extract unique subjects
        const uniqueSubjects = Array.from(new Set(res.data.map((t: any) => t.subject).filter(Boolean))) as string[];
        setSubjects(uniqueSubjects);
      }
    } catch (err: any) {
      console.error('Failed to fetch tests:', err);
      toast.error('Failed to fetch tests: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewClick = async (record: any) => {
    setViewingTest(record);
    setShowViewModal(true);

    if (record.questions && record.questions.length > 0) {
      if (typeof record.questions[0] === 'object' && 'question' in record.questions[0]) {
        setTestQuestions(record.questions);
      } else {
        setTestQuestions([]);
        setLoadingQuestions(true);
        try {
          const res = await api.post('/questions/fetchBulk', { question_ids: record.questions });
          console.log('Fetch Bulk Response:', res);
          let fetched: any[] = [];
          if (res.data) fetched = res.data;
          else if (Array.isArray(res)) fetched = res;
          else if (res.questions) fetched = res.questions;

          if (fetched.length > 0) {
            const uniqueMap = new Map();
            fetched.forEach(q => {
              const uniqueKey = (q.question || q.id || '').trim();
              if (uniqueKey && !uniqueMap.has(uniqueKey)) {
                uniqueMap.set(uniqueKey, q);
              }
            });
            const uniqueQuestions = Array.from(uniqueMap.values());

            uniqueQuestions.sort((a, b) => {
              const indexA = record.questions.indexOf(a.id);
              const indexB = record.questions.indexOf(b.id);
              return (indexA === -1 ? 9999 : indexA) - (indexB === -1 ? 9999 : indexB);
            });

            setTestQuestions(uniqueQuestions);
          } else {
            setTestQuestions([]);
          }
        } catch (err) {
          console.error('Failed to fetch bulk questions:', err);
        } finally {
          setLoadingQuestions(false);
        }
      }
    } else {
      setTestQuestions([]);
    }
  };

  const handlePublishDraft = () => {
    if (!viewingTest) return;
    const setupData = {
      id: viewingTest.id,
      testName: viewingTest.name,
      difficulty: viewingTest.difficulty ? viewingTest.difficulty.charAt(0).toUpperCase() + viewingTest.difficulty.slice(1) : 'Easy',
      subjectName: viewingTest.subject,
      topicName: viewingTest.topics?.[0] || 'N/A',
      subTopicName: viewingTest.sub_topics?.[0] || 'N/A',
      duration: viewingTest.total_time,
      noOfQuestions: viewingTest.total_questions || viewingTest.questions?.length || 0,
      correctAnswer: viewingTest.correct_marks
    };
    sessionStorage.setItem('testSetupData', JSON.stringify(setupData));
    if (testQuestions && testQuestions.length > 0) {
      sessionStorage.setItem('testQuestions', JSON.stringify(testQuestions));
    }
    navigate('/confirmation');
  };

  const handleEditClick = (record: any) => {
    setEditingTest({
      id: record.id,
      testName: record.name,
      noOfQuestions: record.total_questions,
      duration: record.total_time,
      difficulty: record.difficulty ? record.difficulty.charAt(0).toUpperCase() + record.difficulty.slice(1) : 'Easy',
      subject: record.subject,
      correctAnswer: record.correct_marks,
      wrongAnswer: record.wrong_marks,
      unattempted: record.unattempt_marks,
      topic: record.topics?.[0],
      subTopic: record.sub_topics?.[0],
    });
    setShowEditModal(true);
  };

  const handleSaveModal = async (updatedData: any) => {
    try {
      if (editingTest?.id) {
        await api.put(`/tests/${editingTest.id}`, {
          name: updatedData.testName,
          total_questions: parseInt(updatedData.noOfQuestions),
          total_time: parseInt(updatedData.duration),
          total_marks: parseInt(updatedData.correctAnswer) * parseInt(updatedData.noOfQuestions),
          difficulty: updatedData.difficulty?.toLowerCase(),
          correct_marks: parseInt(updatedData.correctAnswer),
          wrong_marks: parseInt(updatedData.wrongAnswer),
          unattempt_marks: parseInt(updatedData.unattempted),
          subject: updatedData.subject,
          topics: updatedData.topic ? [updatedData.topic] : [],
          sub_topics: updatedData.subTopic ? [updatedData.subTopic] : [],
        });
        toast.success('Test details updated successfully');
        setShowEditModal(false);
        fetchTests();
      }
    } catch (err: any) {
      try {
        const jsonPart = err.message.substring(err.message.indexOf('['));
        const errors = JSON.parse(jsonPart);
        const msg = errors[0]?.msg || err.message;
        toast.error('Failed to update test: ' + msg);
      } catch (e) {
        toast.error('Failed to update test: ' + err.message);
      }
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getStatusClass = (status: string) => {
    if (!status) return styles.statusDraft;
    const s = status.toLowerCase();
    if (s === 'live' || s === 'published') return styles.statusPublished;
    if (s === 'scheduled') return styles.statusScheduled;
    return styles.statusDraft;
  };

  // Filter Data
  const filteredData = tests.filter((test) => {
    const matchSearch = test.name?.toLowerCase().includes(searchText.toLowerCase());
    const matchSubject = subjectFilter ? test.subject === subjectFilter : true;
    const matchStatus = statusFilter 
      ? (statusFilter === 'published' ? test.status === 'live' || test.status === 'published' : test.status === statusFilter)
      : true;
    return matchSearch && matchSubject && matchStatus;
  });

  // Ant Design Table Columns
  const columns = [
    {
      title: 'Test Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <div>
          <div className={styles.testName}>{text}</div>
          <div className={styles.testDetails}>
            {record.total_questions || record.questions?.length || 0} Questions • {record.total_time || 0} Mins
          </div>
        </div>
      ),
    },
    {
      title: 'Subject',
      dataIndex: 'subject',
      key: 'subject',
      render: (text: string) => <span className={styles.subjectCol}>{text}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span className={`${styles.statusBadge} ${getStatusClass(status)}`} style={{textTransform: 'capitalize'}}>
          {status || 'draft'}
        </span>
      ),
    },
    {
      title: 'Created Date',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (date: string) => <span className={styles.dateCol}>{formatDate(date)}</span>,
    },
    {
      title: 'Actions',
      key: 'actions',
      align: 'right' as const,
      render: (_: any, record: any) => (
        <Space size="small">
          <Button type="text" icon={<EyeOutlined />} title="View" onClick={() => handleViewClick(record)} />
          <Button type="text" icon={<EditOutlined />} title="Edit" onClick={() => handleEditClick(record)} />
          <Button type="text" danger icon={<DeleteOutlined />} title="Delete" />
        </Space>
      ),
    },
  ];

  return (
    <MainLayout secondarySidebar={<SecondarySidebar />} hidePrimarySidebar={true}>
      <div className={styles.container}>
        {showEditModal && (
          <EditTestModal 
            onClose={() => setShowEditModal(false)} 
            onSave={handleSaveModal}
            initialData={editingTest}
          />
        )}

        {showViewModal && viewingTest && (
          <Modal
            title={<span style={{ fontSize: '1.25rem', fontWeight: 600 }}>Test Overview</span>}
            open={showViewModal}
            onCancel={() => setShowViewModal(false)}
            footer={[
              viewingTest.status === 'draft' && (
                <Button key="publish" type="primary" onClick={handlePublishDraft}>
                  Publish
                </Button>
              ),
              <Button key="close" onClick={() => setShowViewModal(false)}>
                Close
              </Button>,
            ].filter(Boolean)}
            width={900}
            centered
            styles={{ padding: '0 24px 24px' }}
          >
            <Tabs defaultActiveKey="overview">
              <TabPane tab="Test Details" key="overview">
                <Descriptions bordered column={1} size="small" style={{ marginTop: '0.5rem' }}>
                  <Descriptions.Item label="Name">{viewingTest.name}</Descriptions.Item>
                  <Descriptions.Item label="Subject">{viewingTest.subject}</Descriptions.Item>
                  <Descriptions.Item label="Topic">{viewingTest.topics?.[0] || 'N/A'}</Descriptions.Item>
                  <Descriptions.Item label="Sub Topic">{viewingTest.sub_topics?.[0] || 'N/A'}</Descriptions.Item>
                  <Descriptions.Item label="Status"><span style={{ textTransform: 'capitalize' }}>{viewingTest.status || 'draft'}</span></Descriptions.Item>
                  <Descriptions.Item label="Difficulty"><span style={{ textTransform: 'capitalize' }}>{viewingTest.difficulty || 'Easy'}</span></Descriptions.Item>
                  <Descriptions.Item label="Duration">{viewingTest.total_time || 0} Mins</Descriptions.Item>
                  <Descriptions.Item label="Total Questions">{viewingTest.total_questions || viewingTest.questions?.length || 0}</Descriptions.Item>
                  <Descriptions.Item label="Total Marks">{viewingTest.total_marks || 0}</Descriptions.Item>
                  <Descriptions.Item label="Marking Scheme">
                    <span style={{ color: '#16a34a' }}>+{viewingTest.correct_marks || 0}</span> / <span style={{ color: '#dc2626' }}>{viewingTest.wrong_marks || 0}</span> / <span style={{ color: '#64748b' }}>{viewingTest.unattempt_marks || 0}</span>
                  </Descriptions.Item>
                  <Descriptions.Item label="Created At">{formatDate(viewingTest.created_at)}</Descriptions.Item>
                </Descriptions>
              </TabPane>
              <TabPane tab={`Questions (${testQuestions.length || viewingTest.total_questions || 0})`} key="questions">
                <div style={{ marginTop: '0.5rem', maxHeight: '600px', overflowY: 'auto', paddingRight: '8px' }} className="custom-scrollbar">
                  {loadingQuestions ? (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                      <Spin size="large" />
                      <div style={{ marginTop: '1rem', color: '#64748b' }}>Loading questions...</div>
                    </div>
                  ) : testQuestions.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
                      No questions found for this test.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      {testQuestions.map((q, idx) => (
                        <Descriptions 
                          key={q.id || idx} 
                          bordered 
                          column={1} 
                          size="small" 
                          title={
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span>Question {idx + 1}</span>
                              <Space size="small">
                                <Tag color={q.difficulty === 'hard' ? 'red' : q.difficulty === 'medium' ? 'orange' : 'green'} style={{ textTransform: 'capitalize', margin: 0 }}>
                                  {q.difficulty || viewingTest.difficulty || 'Easy'}
                                </Tag>
                              </Space>
                            </div>
                          }
                          style={{ backgroundColor: '#fff' }}
                        >
                          <Descriptions.Item label="Question">
                            <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: q.question }} />
                          </Descriptions.Item>
                          <Descriptions.Item label="Option A">
                            <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: q.option1 }} />
                          </Descriptions.Item>
                          <Descriptions.Item label="Option B">
                            <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: q.option2 }} />
                          </Descriptions.Item>
                          <Descriptions.Item label="Option C">
                            <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: q.option3 }} />
                          </Descriptions.Item>
                          <Descriptions.Item label="Option D">
                            <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: q.option4 }} />
                          </Descriptions.Item>
                          <Descriptions.Item label="Correct Option">
                            <Tag color="green" style={{ textTransform: 'uppercase', margin: 0, fontWeight: 600 }}>
                              {q.correct_option?.replace('option', 'Option ')}
                            </Tag>
                          </Descriptions.Item>
                          {q.explanation && (
                            <Descriptions.Item label="Explanation">
                              <div className={styles.richContent} dangerouslySetInnerHTML={{ __html: q.explanation }} />
                            </Descriptions.Item>
                          )}
                          <Descriptions.Item label="Tags">
                            <Space wrap>
                              {q.topic && <Tag color="blue">{q.topic}</Tag>}
                              {q.sub_topic && <Tag color="cyan">{q.sub_topic}</Tag>}
                              {!q.topic && !q.sub_topic && <span style={{ color: '#94a3b8' }}>None</span>}
                            </Space>
                          </Descriptions.Item>
                        </Descriptions>
                      ))}
                    </div>
                  )}
                </div>
              </TabPane>
            </Tabs>
          </Modal>
        )}

        {/* Main Content Area */}
        <div className={styles.mainWrapper}>
          {/* Content Canvas */}
          <main className={styles.mainContent}>
            <div className={styles.pageHeader}>
              <h2 className={styles.pageTitle}>All Tests</h2>
              <p className={styles.pageSubtitle}>Manage and view all created tests across subjects.</p>
            </div>

            {/* Toolbar */}
            <div className={styles.toolbar}>
              <Input
                className={styles.searchBar}
                placeholder="Search tests by name..."
                prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
                style={{ borderRadius: '8px', padding: '8px 12px' }}
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
              />
              
              <div className={styles.filtersWrapper}>
                <Select
                  className={styles.filterSelect}
                  placeholder="All Subjects"
                  value={subjectFilter || undefined}
                  onChange={value => setSubjectFilter(value || '')}
                  allowClear
                >
                  {subjects.map(sub => (
                    <Option key={sub} value={sub}>{sub}</Option>
                  ))}
                </Select>

                <Select
                  className={styles.filterSelect}
                  placeholder="All Statuses"
                  value={statusFilter || undefined}
                  onChange={value => setStatusFilter(value || '')}
                  allowClear
                >
                  <Option value="published">Published</Option>
                  <Option value="draft">Draft</Option>
                  <Option value="scheduled">Scheduled</Option>
                </Select>
              </div>
            </div>

            {/* Data Table Card */}
            <div className={styles.tableCard}>
              <Table 
                columns={columns} 
                dataSource={filteredData} 
                rowKey="id"
                loading={isLoading}
                scroll={{ x: 1000, y: 'calc(100vh - 400px)' }}
                pagination={{ 
                  pageSize: 10,
                  showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} results`
                }}
                className="custom-antd-table"
              />
            </div>
          </main>
        </div>
      </div>
    </MainLayout>
  );
};
