import Brand from './Brand';

export default function Footer({ onMove }) {
  return (
    <footer>
      <Brand onClick={() => onMove('top')}/>
      <p>작은 매장의 문제를 운영 데이터로.</p>
      <span className="dev-badge"><i/>개발 진행 중</span>
      <span>© 2026 StoreFlow. Team 이륙</span>
    </footer>
  );
}
