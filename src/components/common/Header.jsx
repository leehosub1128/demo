import { useEffect, useRef, useState } from 'react';
import Brand from './Brand';
import Icon from './Icon';

const navItems = [
  { id: 'problem', label: '왜 StoreFlow인가요?' },
  { id: 'features', label: '주요 기능' },
  { id: 'customers', label: '추천 매장' },
  { id: 'flow', label: '이용 방법' },
  { id: 'impact', label: '도입 효과' },
];

export default function Header({ onMove, onOpenPlan, isPlanPage = false, activeSection = '' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const closeOnOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutside);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutside);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const move = (id) => {
    onMove(id);
    setMenuOpen(false);
  };

  const openPlan = () => {
    onOpenPlan();
    setMenuOpen(false);
  };

  return (
    <header className={scrolled ? 'scrolled' : ''} ref={headerRef}>
      <Brand onClick={() => move('top')}/>
      <nav id="site-nav" className={menuOpen ? 'open' : ''}>
        {isPlanPage ? (
          <button onClick={() => move('top')}>서비스 소개</button>
        ) : (
          navItems.map((item) => (
            <button
              key={item.id}
              className={activeSection === item.id ? 'nav-current' : ''}
              aria-current={activeSection === item.id ? 'true' : undefined}
              onClick={() => move(item.id)}
            >
              {item.label}
            </button>
          ))
        )}
        <button className={isPlanPage ? 'nav-current' : ''} onClick={openPlan}>화면 구상도</button>
      </nav>
      <p className="header-message">매장 운영의 흐름을 바꾸다</p>
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
      >
        <Icon name={menuOpen ? 'x' : 'menu'}/>
      </button>
    </header>
  );
}
