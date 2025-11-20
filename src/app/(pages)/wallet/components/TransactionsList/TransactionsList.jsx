'use client';
import React from 'react';
import styles from './transactions.module.css';

// ✅ Memoized transaction item to prevent re-renders
const TransactionItem = React.memo(({ item }) => (
  <div className={styles.rowItem}>
    <div className={styles.meta}>
      <div className={styles.name}>{item.title}</div>
      <div className={styles.type}>{item.type}</div>
    </div>
    <div className={styles.amount}>{item.amount} ر.س</div>
  </div>
));
TransactionItem.displayName = 'TransactionItem';

function TransactionsList({ items }) {
  return (
    <div className={styles.transCard}>
      <h5 className={styles.title}>عمليات الشراء والحجز</h5>
      <div className={styles.list}>
        {items.map((it, idx) => (
          <TransactionItem key={it.id || `txn-${idx}`} item={it} />
        ))}
      </div>
    </div>
  );
}

// ✅ Prevent re-renders when items array reference doesn't change
export default React.memo(TransactionsList);