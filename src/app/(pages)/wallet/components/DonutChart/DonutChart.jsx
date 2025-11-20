// FILE: components/DonutChart.jsx
'use client';
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import styles from './DonutChart.module.css';

const COLORS = ['#094EFD', "#F901C9", '#3ad0ff'];

function DonutChart({ data, centerLabel }) {
  // ✅ Memoize cells to prevent re-creating on every render
  const cells = useMemo(() => 
    data.map((entry, index) => (
      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
    )),
    [data]
  );

  return (
    <div className={styles.donutWrap}>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={48}
            outerRadius={70}
            paddingAngle={4}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            isAnimationActive={false}
            animationDuration={0}
          >
            {cells}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {centerLabel && <div className={styles.centerLabel}>{centerLabel}</div>}
    </div>
  );
}

// ✅ Prevent re-renders when data/centerLabel don't change
export default React.memo(DonutChart);