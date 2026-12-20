import { useLayoutEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import Wordmark from './Wordmark';
import { MenuIcon } from './Icons';
import './SiteHeader.css';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact', cta: true },
];

const isOpen = (el) => {
  try {
    return el.matches(':popover-open');
  } catch {
    return false;
  }
};

// One list of links serves both layouts. When everything fits on one row it
// shows inline; otherwise it collapses into a native popover behind a Menu
// button. There is no fixed breakpoint: the row is measured, so longer labels
// or bigger text settings move the switch point automatically.
function SiteHeader() {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    let wide = false;
    let lastWidth = 0;

    const sync = () => {
      const width = header.clientWidth;
      // While collapsed, only re-check when there is more room than before.
      if (!wide && lastWidth && width <= lastWidth) {
        lastWidth = width;
        return;
      }
      lastWidth = width;
      const wasOpen = isOpen(menu);

      header.classList.add('is-measuring', 'is-wide');
      menu.removeAttribute('popover');
      wide = inner.scrollWidth <= inner.clientWidth;

      if (!wide) {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen) menu.showPopover?.();
      }
      requestAnimationFrame(() => header.classList.remove('is-measuring'));
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(header);
    observer.observe(menu);
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    if (isOpen(menuRef.current)) menuRef.current.hidePopover?.();
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header__bar">
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="header-inner container" ref={innerRef}>
          <Wordmark />
          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="site-menu"
              aria-controls="site-menu"
            >
              <MenuIcon />
              <span>Menu</span>
            </button>
            <ul id="site-menu" className="site-menu" ref={menuRef}>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    viewTransition
                    className={link.cta ? 'nav-link nav-link--cta' : 'nav-link'}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
