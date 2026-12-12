/**
 * Animated bottom-center prompt that smooth-scrolls to the About section.
 */
export default function ScrollIndicator({ onClick, styles }) {
  return (
    <button
      type="button"
      className={styles.scrollIndicator}
      onClick={onClick}
      aria-label="Scroll to next section"
    >
      <span className={styles.scrollLabel}>Scroll</span>
      <span className={styles.scrollTrack}>
        <span className={styles.scrollPulse} />
      </span>
    </button>
  );
}
