export default function Card({ children, className = '', as: Component = 'div' }) {
  return (
    <Component className={`glass-card rounded-lg p-5 ${className}`}>
      {children}
    </Component>
  );
}
