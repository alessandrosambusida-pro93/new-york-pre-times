import styles from './StatusMessage.module.css';

// Mostro un messaggio dentro la pagina e, se serve, un'azione da fare.
function StatusMessage({ message, actionLabel, onAction, isError = false }) {
  return (
    <div className={styles.status} role={isError ? 'alert' : 'status'}>
      <p className={styles.message}>{message}</p>
      {onAction && (
        <button className={styles.button} type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default StatusMessage;
