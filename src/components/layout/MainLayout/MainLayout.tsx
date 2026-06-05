import React from 'react';
import styles from './MainLayout.module.css';
import { Header } from '../Header/Header';
import { PrimarySidebar } from '../PrimarySidebar/PrimarySidebar';

interface MainLayoutProps {
  children: React.ReactNode;
  secondarySidebar?: React.ReactNode;
  hidePrimarySidebar?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, secondarySidebar, hidePrimarySidebar }) => {
  return (
    <div className={styles.layoutContainer}>
      <Header />
      <div className={styles.mainBody}>
        {!hidePrimarySidebar && <PrimarySidebar />}
        {secondarySidebar && secondarySidebar}
        <div className={styles.contentWrapper}>
          <main className={`${styles.mainArea} custom-scrollbar`}>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};
