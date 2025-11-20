'use client';
import React, { useMemo } from 'react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './barchart.module.css';

function BarChart({ data }) {
  // ✅ Memoize chart config
  const chartMargin = useMemo(() => ({ top: 20, right: 10, left: 10, bottom: 20 }), []);
  const xAxisTick = useMemo(() => ({ fill: '#FFFFFF', fontSize: 12 }), []);
  const yAxisTick = useMemo(() => ({ fill: '#FFFFFF', fontSize: 12 }), []);
  const topupRadius = useMemo(() => [25, 25, 8, 8], []);
  const payRadius = useMemo(() => [25, 25, 4, 4], []);

  return (
    <div className={styles.barWrap}>
      <ResponsiveContainer width="100%" height={300}>
        <ReBarChart data={data} margin={chartMargin}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="date" tick={xAxisTick} />
          <YAxis tick={yAxisTick} />
          <Tooltip />
          <Bar dataKey="topup" fill='#F901C9' barSize={30} radius={topupRadius} isAnimationActive={false} />
          <Bar dataKey="pay" fill='#094EFD' barSize={30} radius={payRadius} isAnimationActive={false} />
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ✅ Prevent re-renders when data doesn't change
export default React.memo(BarChart);