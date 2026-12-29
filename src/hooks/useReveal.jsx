import { useEffect, useRef } from 'react';

let observer;

// One shared observer: each element is revealed once, then no longer watched.
const getObserver = () => {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.visible = 'true';
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  return observer;
};

const useReveal = () => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    getObserver().observe(element);
    return () => getObserver().unobserve(element);
  }, []);

  return ref;
};

export default useReveal;
