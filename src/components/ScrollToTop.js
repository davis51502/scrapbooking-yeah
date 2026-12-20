import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Start each page at the top when you click to it.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default ScrollToTop;
