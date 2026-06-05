import React from 'react';
import styles from './PrimarySidebar.module.css';
import {
  SidebarIcon1, SidebarIcon2, SidebarIcon3, SidebarIcon4, SidebarIcon5,
  SidebarIcon6, SidebarIcon7, SidebarIcon8, SidebarIcon9, SidebarIcon10, SidebarIcon11, SidebarIconBottom
} from '../../../data/svgData';

export const PrimarySidebar: React.FC = () => {
  const icons = [
    SidebarIcon1, SidebarIcon2, SidebarIcon3, SidebarIcon4,
    SidebarIcon5, SidebarIcon6, SidebarIcon7, SidebarIcon8,
    SidebarIcon9, SidebarIcon10, SidebarIcon11
  ];

  return (
    <aside className={`${styles.sidebar} custom-scrollbar`}>
      {icons.map((Icon, idx) => (
        <button key={idx} className={styles.iconButton}>
          <Icon className={styles.icon} />
        </button>
      ))}
      <button className={`${styles.iconButton} ${styles.bottomButton}`}>
        <SidebarIconBottom className={styles.icon} />
      </button>
    </aside>
  );
};
