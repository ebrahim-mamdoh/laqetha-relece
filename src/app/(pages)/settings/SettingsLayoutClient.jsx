"use client";

import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import useSettingsLayout from "./useSettingsLayout";
import styles from "./setLayout.module.css";

// ✅ Memoize sidebar item component
const SidebarItem = React.memo(({ item, active }) => (
  <Link
    href={item.href}
    className={`${styles.navItem} ${active ? styles.active : ""}`}
  >
    <span>{item.label}</span>
  </Link>
));
SidebarItem.displayName = 'SidebarItem';

// ✅ Memoize mobile nav item
const MobileNavItem = React.memo(({ item }) => (
  <Link href={item.href} className={styles.mobileNavItem}>
    {item.label}
  </Link>
));
MobileNavItem.displayName = 'MobileNavItem';

function SettingsLayoutClient({ children }) {
  const {
    pathname,
    currentTabLabel,
    mobileOpen,
    openMenu,
    closeMenu,
    navigateToRoot,
    sidebarItems,
  } = useSettingsLayout();

  const isSubRoute = pathname !== "/settings";

  // ✅ Memoize rendered sidebar items
  const renderedSidebarItems = useMemo(
    () => sidebarItems.map((item) => {
      const active = pathname.startsWith(item.href);
      return <SidebarItem key={item.id} item={item} active={active} />;
    }),
    [sidebarItems, pathname]
  );

  // ✅ Memoize rendered mobile nav items
  const renderedMobileItems = useMemo(
    () => sidebarItems.map((item) => <MobileNavItem key={item.id} item={item} />),
    [sidebarItems]
  );

  // ✅ Memoize animation variants
  const pageVariants = useMemo(
    () => ({
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -20 },
    }),
    []
  );

  const overlayVariants = useMemo(
    () => ({
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    }),
    []
  );

  const drawerVariants = useMemo(
    () => ({
      initial: { x: "100%" },
      animate: { x: 0 },
      exit: { x: "100%" },
    }),
    []
  );

  return (
    <div className={`container-fluid ${styles.settingsWrapper}`} dir="rtl">
      <div className="row g-3">

        {/* ===== Desktop Sidebar ===== */}
         <aside className={`col-md-3 ${styles.sidebar} d-none d-md-block`}>
          <div className={styles.sidebarInner}>
            <nav className={styles.navList}>
              {renderedSidebarItems}
            </nav>
          </div>
        </aside>
        {/* ===== Mobile Header ===== */}
        <div className="d-md-none col-12">
          <div className={styles.mobileHeaderRow}>
            <button className={styles.mobileMenuBtn} onClick={openMenu}>
              ☰ الأقسام
            </button>
            <div className={styles.mobileTitle}>الإعدادات</div>
          </div>
        </div>

        {/* ===== Content Area ===== */}
        <main className="col-12 col-md-9">
          {isSubRoute && (
            <div className={`${styles.mobileSubHeader} d-md-none`}>
              <button className={styles.backBtn} onClick={navigateToRoot}>
                ← الرجوع
              </button>
              <div className={styles.subTitle}>{currentTabLabel}</div>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={pageVariants.initial}
              animate={pageVariants.animate}
              exit={pageVariants.exit}
              transition={{ duration: 0.2 }}
              className={styles.motionInner}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* ===== Mobile Drawer ===== */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            className={styles.mobileOverlay}
            initial={overlayVariants.initial}
            animate={overlayVariants.animate}
            exit={overlayVariants.exit}
          >
            <motion.div
              className={styles.mobileDrawer}
              initial={drawerVariants.initial}
              animate={drawerVariants.animate}
              exit={drawerVariants.exit}
            >
              <div className={styles.mobileDrawerHeader}>
                <button className={styles.closeBtn} onClick={closeMenu}>
                  ✕
                </button>
                <h6>أقسام الإعدادات</h6>
              </div>

              <nav className={styles.mobileNavList}>
                {renderedMobileItems}
              </nav>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}

// ✅ Export memoized version
export default React.memo(SettingsLayoutClient);
