import React, { useState } from 'react';
import styles from './SidebarMenu.module.css';

interface MenuItem {
  label: string;
  children?: MenuItem[];
}

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  menuItems,
}) => {
  const [openSubmenus, setOpenSubmenus] = useState<Set<string>>(new Set());

  const toggleSubmenu = (label: string) => {
    const newOpenSubmenus = new Set(openSubmenus);
    if (openSubmenus.has(label)) {
      newOpenSubmenus.delete(label);
    } else {
      newOpenSubmenus.add(label);
    }
    setOpenSubmenus(newOpenSubmenus);
  };

  const renderMenuItem = (item: MenuItem, depth: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openSubmenus.has(item.label);

    return (
      <div key={item.label} className={styles.menuItem} style={{ paddingLeft: `${depth * 20}px` }}>
        <div 
          className={styles.menuItemHeader}
          onClick={() => hasChildren && toggleSubmenu(item.label)}
        >
          <span className={styles.menuItemLabel}>{item.label}</span>
          {hasChildren && (
            <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}>
              ▶
            </span>
          )}
        </div>
        
        {hasChildren && isOpen && (
          <div className={styles.submenu}>
            {item.children?.map(child => renderMenuItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}
      
      <div className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.header}>
          <h3>Menu</h3>
          <button onClick={onClose} className={styles.closeButton}>
            ✕
          </button>
        </div>
        
        <div className={styles.menuItems}>
          {menuItems.map(item => renderMenuItem(item))}
        </div>
      </div>
    </>
  );
};