// Shared button / link with premium variants.
// Renders an <a> by default (set `as="button"` for form actions).

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-60";

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants = {
  primary:
    "bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark hover:-translate-y-0.5",
  gold: "bg-gold-bright text-brand-deep shadow-lg shadow-gold/30 hover:brightness-[1.06] hover:-translate-y-0.5",
  outline:
    "border border-line bg-surface text-ink hover:border-brand hover:text-brand",
  ghostLight: "border border-white/25 text-white hover:bg-white/10",
};

export default function Button({
  as = "a",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const Tag = as;
  return (
    <Tag
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
