import {
  MutedIcon,
  PauseIcon,
  PlayIcon,
  SoundIcon,
} from "@/components/ui/MediaIcons";

/**
 * Glassmorphism video playback controls and temporary unmute hint badge.
 */
export default function HeroControls({
  isPlaying,
  isMuted,
  showHint,
  onTogglePlay,
  onToggleMute,
  styles,
}) {
  return (
    <>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.ctrlBtn}
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        <button
          type="button"
          className={styles.ctrlBtn}
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? <MutedIcon /> : <SoundIcon />}
        </button>
      </div>

      {isMuted && showHint && (
        <button
          type="button"
          className={styles.soundHint}
          onClick={onToggleMute}
          aria-label="Tap for sound"
        >
          <span className={styles.soundHintDot} />
          <span className={styles.soundHintText}>Tap for sound</span>
        </button>
      )}
    </>
  );
}
