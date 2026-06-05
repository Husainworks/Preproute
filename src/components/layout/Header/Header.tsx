import React from 'react';
import styles from './Header.module.css';
import { BellSvg, ChevronDownSvg } from '../../../data/svgData';
import { images } from '../../../data/imageData';

export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      {/* Logo Area */}
      <div className={styles.logoArea}>
        <a href='/' className={styles.logoContent}>
          <img src={images.prepRouteLogo} alt="Preproute" />
        </a>
      </div>
      
      {/* Right Header Content */}
      <div className={styles.rightContent}>
        <div className={styles.actionGroup}>
          {/* Notification Bell */}
          <button className={styles.bellButton}>
            <BellSvg className={styles.bellIcon} />
            <span className={styles.notificationBadge}></span>
          </button>
          
          {/* User Profile */}
          <div className={styles.userProfile}>
            <img 
              alt="Alex Wando" 
              className={styles.profileImage} 
              src={images.profilePic} 
            />
            <div className={styles.userInfo}>
              <span className={styles.userName}>Alex Wando</span>
              <span className={styles.userRole}>Admin</span>
            </div>
            <ChevronDownSvg className={styles.chevronIcon} />
          </div>
        </div>
      </div>
    </header>
  );
};
