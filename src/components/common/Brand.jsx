export function BrandMark({ light = false }) {
  return (
    <span className={`brand-mark ${light ? 'white' : ''}`} aria-hidden="true">
      <img src="/images/storeflow-logo.png" alt=""/>
    </span>
  );
}

export default function Brand({ onClick }) {
  return (
    <button className="brand" onClick={onClick} aria-label="StoreFlow 처음으로">
      <BrandMark/><strong>Store<span>Flow</span></strong>
    </button>
  );
}
