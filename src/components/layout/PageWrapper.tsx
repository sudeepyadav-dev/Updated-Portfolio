import { ReactNode, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profileConfig } from '../../data/profile';

interface PageWrapperProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function PageWrapper({ title, description, children }: PageWrapperProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = `${title} | ${profileConfig.name}`;
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [title, description]);

  return (
    <motion.main
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="min-h-[calc(100vh-14rem)] pb-20 pt-10 sm:pt-14"
    >
      {children}
    </motion.main>
  );
}
