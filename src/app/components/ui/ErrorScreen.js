import styles from './ErrorScreen.module.css';

// Shared full-screen layout for the 404 page and the "something broke" page.
// `title` can contain JSX: wrap words in <span className="outline"> for outlined
// letters or <em> for the blue accent, like the home page hero.
export default function ErrorScreen({ code, eyebrow, title, message, children, headingRef }) {
  return (
    <section className={styles.screen}>
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.arc} aria-hidden="true" />
      {code ? (
        <div className={styles.code} aria-hidden="true">
          {code}
        </div>
      ) : null}

      <div className={styles.content}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 ref={headingRef} tabIndex={headingRef ? -1 : undefined} className={styles.title}>
          {title}
        </h1>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>{children}</div>
      </div>
    </section>
  );
}
