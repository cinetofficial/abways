// Interim wordmark — replace with the approved ABWAYS logo asset when supplied.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-end gap-2 ${className}`}>
      <svg viewBox="0 0 22 20" className="h-5 w-[22px]" aria-hidden>
        <rect x="0" y="12" width="6" height="8" fill="#FFC928" />
        <rect x="8" y="6" width="6" height="14" fill="#FF762E" />
        <rect x="16" y="0" width="6" height="20" fill="#FF762E" />
      </svg>
      <span className="font-display text-[22px] font-extrabold leading-none tracking-[-0.04em]">abways</span>
    </span>
  );
}
