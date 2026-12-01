import { AnimatePresence, m as motion } from 'motion/react';
import { Check, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext.jsx';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';

export default function ToastViewport() {
  const { toasts, dismissToast } = useToast();
  const reducedMotion = useReducedMotion();
  return (
    <div className="toast-viewport" aria-live="polite" aria-relevant="additions text">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div key={toast.id} role="status" className={`toast-message toast-${toast.tone}`} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: 8 }} transition={{ duration: 0.22 }}>
            {toast.tone === 'success' ? <Check size={16} aria-hidden="true" /> : <Info size={16} aria-hidden="true" />}
            <span>{toast.message}</span>
            <button type="button" onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification"><X size={14} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
