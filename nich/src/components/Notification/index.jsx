import React, { useEffect } from 'react';
import styles from './Notification.module.css';

const Notification = ({ message, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={styles.notification}>
      <div className={styles.notificationContent}>
        <span className={styles.icon}>✓</span>
        <span className={styles.message}>{message}</span>
      </div>
      <button className={styles.closeButton} onClick={onClose}>×</button>
    </div>
  );
};

export default Notification;