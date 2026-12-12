import styles from "./Section.module.css";

/**
 * Standard section heading block with uppercase kicker and headline.
 */
export default function SectionHeader({
  kicker,
  className = "",
  titleClassName = "",
  children,
}) {
  const headClasses = className ? `${styles.head} ${className}` : styles.head;
  const titleClasses = titleClassName
    ? `${styles.title} ${titleClassName}`
    : styles.title;

  return (
    <div className={headClasses}>
      <span className={styles.kicker} data-reveal>
        {kicker}
      </span>
      <h2 className={titleClasses} data-reveal>
        {children}
      </h2>
    </div>
  );
}
