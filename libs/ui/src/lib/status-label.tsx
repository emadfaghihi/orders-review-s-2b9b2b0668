import styles from './status-label.module.css';

export function StatusLabel({
  tone,
  children,
}: {
  tone: 'pending' | 'processing' | 'cancelled';
  children: React.ReactNode;
}) {
  return <span className={styles[tone]}>{children}</span>;
}
