// ##### IMPORTS #####
// LIB
import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';


// ##### FUNCTION #####
export default function Scrolling() {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    // 1. If #id, scroll to element
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) { element.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }, 50);
      return () => clearTimeout(timer);
    }

    // 2. If no #id, scroll to top
    window.scrollTo(0, 0);
    
  }, [pathname, hash, key]);
}
