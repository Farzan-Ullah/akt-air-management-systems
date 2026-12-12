import { Header } from "../../components/common/Header/Header";
import { Footer } from "../../components/common/Footer/Footer";
import styles from "./PublicLayout.module.css";

/** Shared public page layout wrapping Header, main content landmark, and Footer. */
export function PublicLayout({ children }) {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.mainContent}>
        {children}
      </main>
      <Footer />
    </>
  );
}
