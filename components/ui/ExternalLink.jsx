/**
 * Anchor wrapper for external links with safe tab-opening attributes.
 */
export default function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
