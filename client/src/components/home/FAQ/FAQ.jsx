import { ArrowRight } from "lucide-react";
import { FAQS } from "../../../data/siteData";
import styles from "./FAQ.module.css";

/** Expandable technical FAQ section. */
export function FAQ() {
  return (
    <section className="section" id="faq">
      <div className={`wrap ${styles.faq}`}>
        <div>
          <div className="eyebrow dark">FREQUENTLY ASKED</div>
          <h2>
            Technical <em>questions</em>
          </h2>
          <p>Have a CAD drawing, BOQ, or custom steel specification? Reach out to our Hyderabad engineering team.</p>
          <a href="#quote" className="text-link">
            Submit a Quick Inquiry <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.faqList}>
          {FAQS.map((f) => (
            <details key={f.question}>
              <summary>
                {f.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
