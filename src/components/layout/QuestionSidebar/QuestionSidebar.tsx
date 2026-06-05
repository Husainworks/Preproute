import React from 'react';
import styles from '../../../pages/ConfirmationScreen/ConfirmationScreen.module.css';
import { CheckCircleSvg, ChevronRightSvg } from '../../../data/svgData';

interface QuestionSidebarProps {
  totalQuestions?: number;
  addedQuestions?: number;
  onQuestionClick?: (index: number) => void;
}

export const QuestionSidebar: React.FC<QuestionSidebarProps> = ({ 
  totalQuestions = 50, 
  addedQuestions = 0,
  onQuestionClick
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const questionsList = Array.from({ length: totalQuestions }, (_, i) => `Question ${i + 1}`);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  
  return (
    <>
      <button 
        className="question-sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000,
          backgroundColor: '#4f46e5',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          cursor: 'pointer'
        }}
      >
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Overlay to close sidebar on mobile */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="question-sidebar-overlay"
        />
      )}

      <aside className={`${styles.secondarySidebar} question-sidebar-drawer ${isOpen ? 'open' : ''}`}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>Question creation</h2>
          <button className={styles.sidebarActionButton} onClick={() => setIsOpen(false)}>
            <svg className={styles.sidebarIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 19l-7-7 7-7m8 14l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          </button>
        </div>
        <div className={`${styles.sidebarContent} custom-scrollbar`} style={{ overflowY: 'auto' }}>
          <p className={styles.sidebarTotal}>Total Questions . {totalQuestions}</p>
          <div className={styles.questionList}>
            {questionsList.map((q, i) => {
              const isAdded = i < addedQuestions;
              return (
                <div 
                  key={i} 
                  className={styles.questionItem}
                  onClick={() => {
                    if (onQuestionClick && isAdded) {
                      onQuestionClick(i);
                      setIsOpen(false);
                    }
                  }}
                  style={{ cursor: isAdded ? 'pointer' : 'default' }}
                >
                  <div className={styles.questionItemLeft}>
                    {isAdded && <CheckCircleSvg className={styles.questionIcon} />}
                    <span className={styles.questionText} style={{ marginLeft: isAdded ? 0 : '1.5rem' }}>{q}</span>
                  </div>
                  <ChevronRightSvg className={styles.questionIcon} />
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
};
