import styles from "./Loader.module.css";

/** Minimal route-level fallback displayed while lazy page chunks load. */
export function Loader() {
  return (
    <div className={styles.pageLoader} role="status" aria-live="polite" aria-label="Loading page">
      <div className={styles.pageLoaderSpinner} aria-hidden="true" />
      <span>Loading...</span>
    </div>
  );
}
