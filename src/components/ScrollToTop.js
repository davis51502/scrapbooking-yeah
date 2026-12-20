import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// When you click to a new page: start at the top, and move keyboard and
// screen-reader focus to the new page's content (not on the first load).
function ScrollToTop() {
  const { pathname } = useLocation();
  const firstLoad = useRef(true);

  // Layout effect: scroll before the browser paints (and before a view
  // transition takes its "after" picture), so the page never jumps.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}

export default ScrollToTop;
