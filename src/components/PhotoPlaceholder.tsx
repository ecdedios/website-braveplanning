type Props = {
  /** What photo belongs here, so the right licensed image gets dropped in. */
  brief: string;
  className?: string;
  tone?: "clay" | "sand" | "marigold";
};

const tones = {
  clay: "bg-clay/40 border-terracotta/60",
  sand: "bg-sand border-clay",
  marigold: "bg-marigold/30 border-marigold-deep",
} as const;

/**
 * Clearly marked stand-in for a licensed photo.
 * Replace with <Image> once real images are supplied (see README).
 */
export function PhotoPlaceholder({ brief, className = "", tone = "clay" }: Props) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${brief}`}
      data-photo-placeholder
      className={`flex items-center justify-center rounded-3xl border-2 border-dashed p-6 text-center ${tones[tone]} ${className}`}
    >
      <p className="max-w-xs text-sm font-medium text-cocoa-soft">
        <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-terracotta-deep">
          Photo placeholder
        </span>
        {brief}
      </p>
    </div>
  );
}
