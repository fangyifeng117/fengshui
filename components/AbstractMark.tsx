export function AbstractMark({ label }: { label: string }) {
  return (
    <svg className="abstract-mark" viewBox="0 0 320 240" role="img" aria-label={label}>
      <rect width="320" height="240" fill="#fbf6ef" />
      <circle cx="118" cy="120" r="36" fill="none" stroke="#2a1814" strokeWidth="3" />
      <circle cx="196" cy="108" r="18" fill="none" stroke="#9e2a2a" strokeWidth="3" />
      <path d="M64 176h192" stroke="#2a1814" strokeOpacity="0.35" />
    </svg>
  );
}
