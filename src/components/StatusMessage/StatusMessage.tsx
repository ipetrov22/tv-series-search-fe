import type { ReactNode } from 'react';
import styles from '@/components/StatusMessage/StatusMessage.module.scss';

type StatusMessageProps = {
  title: string;
  children: ReactNode;
};

export function StatusMessage({ title, children }: StatusMessageProps) {
  return (
    <div className={styles.message}>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
