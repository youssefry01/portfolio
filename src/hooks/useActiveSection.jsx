import { useEffect, useState } from 'react';

const OBSERVER_OPTIONS = { rootMargin: '-40% 0px -50% 0px' };

const useActiveSection = (sectionIds) => {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (current) setActiveId(current.target.id);
    }, OBSERVER_OPTIONS);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
};

export default useActiveSection;
