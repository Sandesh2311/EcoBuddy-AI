export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-forest text-white shadow-glow hover:bg-green-800',
    secondary: 'bg-white/80 text-forest ring-1 ring-forest/15 hover:bg-white',
    ghost: 'bg-transparent text-ink hover:bg-white/70',
  };

  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
