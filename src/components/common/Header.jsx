import { useEffect, useState } from 'react';
import Brand from './Brand';
import Icon from './Icon';

export default function Header({ onMove, onOpenPlan, isPlanPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const move = (id) => {
    onMove(id);
    setMenuOpen(false);
  };

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <Brand onClick={() => move('top')}/>
      <nav className={menuOpen ? 'open' : ''}>
        {isPlanPage ? (
          <button onClick={() => move('top')}>서비스 소개</button>
        ) : (
          <>
            <button onClick={() => move('problem')}>왜 StoreFlow인가요?</button>
            <button onClick={() => move('features')}>주요 기능</button>
            <button onClick={() => move('customers')}>추천 매장</button>
            <button onClick={() => move('flow')}>이용 방법</button>
            <button onClick={() => move('impact')}>도입 효과</button>
          </>
        )}
        <button className={isPlanPage ? 'nav-current' : ''} onClick={onOpenPlan}>화면 구성도</button>
      </nav>
      <p className="header-message">매장 운영의 흐름을 바꾸다</p>
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴">
        <Icon name={menuOpen ? 'x' : 'menu'}/>
      </button>
    </header>
  );
}
