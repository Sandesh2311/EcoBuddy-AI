function getButtonText(children) {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) {
    return children.map(getButtonText).filter(Boolean).join(' ');
  }
  if (children && typeof children === 'object' && 'props' in children) {
    return getButtonText(children.props.children);
  }
  return '';
}

export default function Button({ children, variant = 'primary', className = '', 'aria-label': ariaLabel, ...props }) {
  const styles = {
    primary: 'bg-forest text-white shadow-glow hover:bg-green-800',
    secondary: 'bg-white/80 text-forest ring-1 ring-forest/15 hover:bg-white',
    ghost: 'bg-transparent text-ink hover:bg-white/70',
  };

  const computedLabel = ariaLabel || getButtonText(children).trim() || undefined;

  return (
    <button
      type="button"
      aria-label={computedLabel}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
