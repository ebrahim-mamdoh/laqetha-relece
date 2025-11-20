"use client";
import React from 'react'
import styles from "./general.module.css";

// ✅ Memoized select component
const SettingSelect = React.memo(({ label, description, options, value = options[0] }) => (
  <div className={`${styles.settingsItem}`}>
    <div>
      <div className={`${styles.label}`}>{label}</div>
      {description && <p className={`${styles.description}`}>{description}</p>}
    </div>
    <div className="dropdown">
      <select className={`${styles.dropdown}`} defaultValue={value}>
        {options.map((opt, idx) => (
          <option key={idx} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  </div>
));
SettingSelect.displayName = 'SettingSelect';

function GeneralSettings() {
  return (
    <div className={`${styles.notificationsPage}`}>
      <h2 className={`${styles.title}`}>الاعدادات العامه</h2>
      
      <SettingSelect 
        label="المظهر" 
        options={["الداكن", "الفاتح"]} 
      />
      
      <SettingSelect 
        label="اللغة" 
        options={["العربيه", "الانجليزيه"]} 
      />
      
      <SettingSelect 
        label="لغة التعليق الصوتي" 
        description="حدد اللغة التي تود التحدث بها مع البرنامج بشكل صوتي"
        options={["تلقائي", "العربيه", "الانجليزيه"]} 
      />
      
      <SettingSelect 
        label="الدولة" 
        description="لا يمكن تعديل هذا الخيار"
        options={["م.ع.السعودية"]} 
      />

      <div className={`${styles.lastSettingsItem}`}>
        <div>
          <div className={`${styles.label}`}>المدينة</div>
          <p className={`${styles.description}`}>حدد المدينة التي تتواجد بها حاليا</p>
        </div>
        <div className="dropdown">
          <select className={`${styles.dropdown}`}>
            <option value="all">جده</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default React.memo(GeneralSettings);
