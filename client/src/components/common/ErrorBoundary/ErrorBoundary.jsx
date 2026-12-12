import { Component } from "react";
import styles from "./ErrorBoundary.module.css";

export class ErrorBoundary extends Component {
  state = { hasError: false, message: "" };

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error.message || "Unexpected rendering error" };
  }

  componentDidCatch(error, info) {
    console.error("UI ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.loginScreen}>
          <div className={styles.loginCard}>
            <div className="eyebrow dark">APPLICATION NOTICE</div>
            <h1>Something went wrong</h1>
            <p>{this.state.message}</p>
            <button className={`btn ${styles.full}`} onClick={() => window.location.reload()}>
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
