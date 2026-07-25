import Brand from './Brand';

export default function Footer({ onMove }) {
  return (
    <footer>
      <Brand onClick={() => onMove('top')}/>
      <p>작은 매장의 문제를 운영 데이터로.</p>
      <span>© 2026 StoreFlow. Team 이륙</span>
    </footer>
  );
}
