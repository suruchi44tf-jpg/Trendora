import { ArrowRight } from 'lucide-react';

export default function Button({ children, className = '', variant = 'primary', showArrow = false, ...props }) {
  const styles = { primary: 'theme-button-primary', outline: 'theme-button-outline' };
  return <button className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition duration-300 hover:-translate-y-0.5 ${styles[variant] ?? styles.primary} ${className}`} {...props}>{children}{showArrow&&<ArrowRight size={15}/>}</button>;
}
