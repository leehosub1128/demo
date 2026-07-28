import { useEffect, useRef, useState } from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Icon from './components/common/Icon';
import { BrandMark } from './components/common/Brand';
import PhoneDemo from './components/demo/PhoneDemo';
import ScreenPlanPage from './pages/ScreenPlanPage';
import useScrollReveal from './hooks/useScrollReveal';
import useActiveSection from './hooks/useActiveSection';
import './App.css';

const navSectionIds = ['problem', 'features', 'customers', 'flow', 'impact'];

const problemItems = [
  {
    number: '01',
    title: '흩어진 소통',
    description: '전화, 메신저, 구두 전달로 중요한 정보가 쉽게 누락되고 담당자가 불분명해집니다.',
    visual: <div className="pictogram chat"><i>시럽이 없어요!</i><i>확인하셨나요?</i><i>누가 처리해요?</i></div>,
  },
  {
    number: '02',
    title: '반복되는 문제',
    description: '처리 이력이 남지 않아 같은 문제가 발생하고, 원인을 찾기 위한 확인도 반복됩니다.',
    visual: <div className="pictogram repeat"><b>?</b><i>기록 없음</i><b>↻</b></div>,
  },
  {
    number: '03',
    title: '늦어지는 대응',
    description: '누가 무엇을 처리하는지 몰라 현장 대응이 늦어지고 고객 경험과 판매 기회를 놓칩니다.',
    visual: <div className="pictogram slow"><i/><b>!</b><i/></div>,
  },
];

const customerItems = [
  {
    icon: '☕',
    title: '개인 카페',
    description: '재고 부족, 기기 점검, 오픈·마감 업무를 교대 직원과 빠르게 공유해야 하는 매장',
    tags: ['재고', '시설', '오픈·마감'],
  },
  {
    icon: '🥐',
    title: '베이커리·디저트',
    description: '생산 일정과 품절 상품, 위생 점검 기록을 시간대별로 관리해야 하는 매장',
    tags: ['생산', '품절', '위생'],
  },
  {
    icon: '🍽',
    title: '소규모 음식점',
    description: '홀과 주방 사이의 요청, 고객 불편, 식자재 이슈를 놓치지 않아야 하는 매장',
    tags: ['고객 요청', '식자재', '주방'],
  },
  {
    icon: '🏪',
    title: '편의점·소매점',
    description: '교대 근무가 많고 진열, 시설, 발주 관련 현장 전달이 자주 발생하는 매장',
    tags: ['교대', '진열', '발주'],
  },
];

const flowItems = [
  ['01', 'camera', '빠르게 기록', '문제가 생기면 사진과 짧은 메모로 현장에서 바로 등록합니다.'],
  ['02', 'users', '실시간 공유', '사장님과 직원이 같은 화면에서 이슈와 담당자를 확인합니다.'],
  ['03', 'check', '상태별 처리', '접수, 확인, 처리 중, 완료까지 진행 상황과 결과를 남깁니다.'],
  ['04', 'chart', '데이터로 개선', '반복 문제와 발생 패턴을 찾아 매장 운영 방식을 개선합니다.'],
];

const screenPreviewItems = [
  { number: '01', icon: 'bolt', title: '시작 화면', description: 'StoreFlow의 핵심 가치를 간결하게 전달합니다.' },
  { number: '04', icon: 'store', title: '매장 대시보드', description: '오늘의 이슈와 공지를 한눈에 확인합니다.' },
  { number: '06', icon: 'camera', title: '이슈 등록', description: '사진과 짧은 메모로 현장 문제를 기록합니다.' },
  { number: '11', icon: 'chart', title: '운영 리포트', description: '쌓인 기록으로 반복되는 문제를 파악합니다.' },
];

const detailFeatureItems = [
  {
    icon: 'bolt',
    title: '현장 이슈 관리',
    description: '사진과 메모로 문제를 등록하고 담당자와 처리 상태를 지정합니다.',
    details: ['유형·우선순위 설정', '담당자 지정', '처리 이력 저장'],
  },
  {
    icon: 'bell',
    title: '공지 및 읽음 확인',
    description: '모든 직원에게 필요한 내용을 전달하고 확인 여부까지 관리합니다.',
    details: ['중요 공지 고정', '직원별 읽음 확인', '전달 누락 방지'],
  },
  {
    icon: 'clock',
    title: '근태 및 교대 관리',
    description: '직원별 근무 일정과 출퇴근 기록을 한 화면에서 확인합니다.',
    details: ['출퇴근 기록', '근무 시간 확인', '다음 근무자 인계'],
  },
  {
    icon: 'store',
    title: '매장과 직원 관리',
    description: '매장 정보와 소속 직원을 관리하고 참여 코드로 간편하게 연결합니다.',
    details: ['매장 정보 관리', '직원 참여 코드', '권한·소속 확인'],
  },
  {
    icon: 'users',
    title: '실시간 협업',
    description: '사장님과 직원이 동일한 현황을 보며 업무 진행 상황을 공유합니다.',
    details: ['상태 실시간 공유', '담당 업무 확인', '반복 질문 감소'],
  },
  {
    icon: 'chart',
    title: '운영 데이터 분석',
    description: '축적된 기록을 바탕으로 자주 발생하는 문제와 추이를 파악합니다.',
    details: ['유형별 발생 통계', '기간별 추이', '반복 문제 발견'],
  },
];

function SectionHeading({ label, title, description, light = false }) {
  return (
    <div className={`section-intro ${light ? 'light' : ''}`}>
      <span>{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function HeroSection({ onMove }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span>●</span> 작은 매장을 위한 새로운 운영 방식</div>
        <h1>매장의 모든 흐름을<br/><em>한눈에, 한 번에.</em></h1>
        <p>
          흩어진 현장 이슈부터 공지, 근태까지.<br/>
          StoreFlow 하나로 더 빠르고 정확하게 관리하세요.
        </p>
        <div className="hero-actions">
          <button className="primary" onClick={() => onMove('features')}>
            StoreFlow 알아보기 <Icon name="arrow" size={18}/>
          </button>
          <button className="text-link" onClick={() => onMove('flow')}>
            이용 흐름 보기 <span>↓</span>
          </button>
        </div>
        <div className="trust">
          <span><Icon name="check" size={16}/> 복잡한 교육 없이</span>
          <span><Icon name="check" size={16}/> 10초 안에 기록</span>
          <span><Icon name="check" size={16}/> 모바일 현장 중심</span>
        </div>
      </div>
      <PhoneDemo/>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="problem" id="problem">
      <SectionHeading
        label="WHY STOREFLOW"
        title={<>매장 운영, 아직도<br/>대화방과 기억에 의존하나요?</>}
        description={<>사소해 보이는 전달 누락과 반복 확인이 쌓이면<br className="br-wide"/>{' '}매장의 시간과 매출 손실로 이어집니다.</>}
      />
      <div className="problem-grid">
        {problemItems.map((item) => (
          <article key={item.number}>
            <span>{item.number}</span>
            {item.visual}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
      <div className="problem-answer">
        <BrandMark/>
        <p>
          <b>StoreFlow는 이 모든 문제를 하나의 흐름으로 연결합니다.</b><br/>
          기록 → 공유 → 처리 → 축적. 현장의 작은 문제가 개선 가능한 운영 데이터로 바뀝니다.
        </p>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="features" id="features">
      <SectionHeading
        light
        label="EVERYTHING IN ONE FLOW"
        title={<>매장에 필요한 모든 기능을<br/>가볍고 빠르게.</>}
        description={<>복잡한 ERP가 아니라, 바쁜 현장에서<br className="br-wide"/>{' '}매일 사용할 수 있는 모바일 운영 도구입니다.</>}
      />
      <div className="feature-grid">
        <article className="featured">
          <div className="feature-icon"><Icon name="bolt"/></div>
          <span>ISSUE MANAGEMENT</span>
          <h3>문제가 생긴 순간,<br/>10초 만에 기록</h3>
          <p>사진과 짧은 메모로 현장 이슈를 남기고, 유형과 우선순위, 담당자, 처리 상태를 한눈에 확인합니다.</p>
          <div className="feature-ui">
            <div><span className="issue-icon orange">!</span><p><b>원두 재고 부족</b><small>방금 전 · 재고</small></p><em>접수</em></div>
            <div><span className="issue-icon blue">⌁</span><p><b>에어컨 점검 필요</b><small>14분 전 · 시설</small></p><em className="blue">처리 중</em></div>
          </div>
        </article>
        <article>
          <div className="feature-icon aqua"><Icon name="users"/></div>
          <span>REAL-TIME TEAMWORK</span>
          <h3>모두가 같은 화면에서<br/>실시간으로 확인</h3>
          <p>사장님과 직원이 이슈 상태와 담당자, 공지 읽음 여부를 함께 보며 반복 질문과 전달 누락을 줄입니다.</p>
          <div className="avatars"><i>김</i><i>박</i><i>이</i><b>모든 직원이 확인했어요</b></div>
        </article>
        <article>
          <div className="feature-icon sky"><Icon name="chart"/></div>
          <span>DATA INSIGHT</span>
          <h3>쌓인 기록이 만드는<br/>더 나은 운영</h3>
          <p>발생 빈도와 유형, 시간대별 추이를 파악하고 반복되는 품절·고장·불편의 근본 원인을 찾습니다.</p>
          <div className="bars"><i/><i/><i/><i/><i/><i/><i/></div>
          <small className="chart-label">이번 주 반복 이슈 23% 감소</small>
        </article>
        <article className="featured staff-feature">
          <div className="feature-icon"><Icon name="clock"/></div>
          <span>STAFF & ATTENDANCE</span>
          <h3>교대 근무와 출퇴근을<br/>더 명확하게 관리</h3>
          <p>직원별 근무 시간과 출퇴근 기록을 한눈에 확인하고, 다음 근무자에게 필요한 요청과 매장 상황을 자연스럽게 이어줍니다.</p>
          <div className="staff-roster">
            <div><i className="staff-avatar mint">김</i><p><b>김하늘</b><small>09:00 - 15:00</small></p><em>근무 중</em></div>
            <div><i className="staff-avatar blue">박</i><p><b>박준호</b><small>15:00 - 21:00</small></p><em className="scheduled">근무 예정</em></div>
          </div>
        </article>
        <article className="wide">
          <div>
            <div className="feature-icon cream"><Icon name="store"/></div>
            <span>ALL-IN-ONE OPERATION</span>
            <h3>공지부터 근태, 매장 참여까지<br/>한 곳에서 관리</h3>
            <p>고정 공지와 읽음 확인, 출퇴근 기록, 매장 참여 코드를 하나의 앱에서 관리합니다.</p>
          </div>
          <div className="wide-ui">
            <span><Icon name="bell"/><b>공지</b><small>읽음 확인까지</small></span>
            <span><Icon name="clock"/><b>근태</b><small>간편한 출퇴근</small></span>
            <span><Icon name="store"/><b>매장</b><small>참여 코드 관리</small></span>
          </div>
        </article>
      </div>
    </section>
  );
}

function CustomersSection() {
  return (
    <section className="customers" id="customers">
      <SectionHeading
        label="BUILT FOR SMALL STORES"
        title={<>이런 매장이라면<br/>StoreFlow가 필요합니다.</>}
        description={<>직원이 교대로 근무하고, 사장님이 항상 현장에 있을 수 없는<br className="br-wide"/>{' '}소규모 오프라인 매장에 가장 잘 맞습니다.</>}
      />
      <div className="customer-grid">
        {customerItems.map((item) => (
          <article key={item.title}>
            <span className="customer-icon">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div>{item.tags.map((tag) => <small key={tag}>{tag}</small>)}</div>
          </article>
        ))}
      </div>
      <div className="use-case">
        <div>
          <span>BEFORE</span>
          <h3>“오후 피크에 시럽이 떨어졌는데<br className="br-uc"/>{' '}단체 대화방 메시지를 늦게 봤어요.”</h3>
          <p>판매 기회를 놓치고, 다음 근무자에게도 같은 상황을 다시 설명해야 합니다.</p>
        </div>
        <i>→</i>
        <div>
          <span>WITH STOREFLOW</span>
          <h3>사진으로 등록하고 담당자를 지정해<br className="br-uc"/>{' '}처리 완료까지 한 화면에서 확인합니다.</h3>
          <p>처리 이력은 자동으로 남고, 반복되는 재고 이슈는 향후 개선 데이터가 됩니다.</p>
        </div>
      </div>
    </section>
  );
}

function FlowSection() {
  return (
    <section className="flow" id="flow">
      <SectionHeading
        label="HOW IT WORKS"
        title={<>복잡한 설정 없이,<br/>현장 업무 그대로.</>}
        description={<>문제가 생긴 순간부터 해결과 개선까지,<br className="br-wide"/>{' '}StoreFlow가 하나의 흐름으로 이어줍니다.</>}
      />
      <div className="flow-steps">
        {flowItems.map(([number, icon, title, description], index) => (
          <div className="flow-step-wrap" key={number}>
            <article>
              <b>{number}</b><div className="step-icon"><Icon name={icon}/></div>
              <h3>{title}</h3><p>{description}</p>
            </article>
            {index < flowItems.length - 1 && <i/>}
          </div>
        ))}
      </div>
    </section>
  );
}

function ScreenPreviewSection({ onOpenPlan }) {
  return (
    <section className="screen-preview" id="screen-preview">
      <SectionHeading
        label="UI BLUEPRINT"
        title={<>실제 사용 흐름을 담은<br/>StoreFlow 화면 구상도</>}
        description={<>핵심 화면 4개를 먼저 살펴보고, 전체 12개 화면에서<br className="br-wide"/>{' '}서비스의 구체적인 사용 흐름을 확인해 보세요.</>}
      />
      <div className="screen-preview-grid">
        {screenPreviewItems.map((item) => (
          <article key={item.number}>
            <div className="preview-phone">
              <div className="preview-status"><span>9:41</span><i/><span>•••</span></div>
              <div className="preview-screen">
                <span className="preview-number">{item.number}</span>
                <div className="preview-icon"><Icon name={item.icon} size={22}/></div>
                <b>{item.title}</b>
                <p>{item.description}</p>
                <div className="preview-lines"><i/><i/><i/></div>
              </div>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
      <button className="screen-preview-link" onClick={onOpenPlan}>
        전체 12개 화면 구상도 보기 <Icon name="arrow" size={18}/>
      </button>
    </section>
  );
}

function DetailFeaturesSection() {
  return (
    <section className="detail-features" id="detail-features">
      <SectionHeading
        label="DETAILED FEATURES"
        title={<>매장 운영에 필요한 기능을<br/>더 구체적으로 살펴보세요.</>}
        description={<>현장에서 자주 발생하는 업무를 여섯 가지 영역으로 정리해<br className="br-wide"/>{' '}StoreFlow 하나에서 자연스럽게 이어지도록 구성했습니다.</>}
      />
      <div className="detail-feature-grid">
        {detailFeatureItems.map((item) => (
          <article key={item.title}>
            <div className="detail-feature-icon"><Icon name={item.icon} size={22}/></div>
            <div className="detail-feature-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul>
                {item.details.map((detail) => (
                  <li key={detail}><Icon name="check" size={14}/>{detail}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="impact" id="impact">
      <div className="impact-copy">
        <span>THE IMPACT</span>
        <h2>작은 기록이 만드는<br/>큰 운영의 변화.</h2>
        <p>매일의 현장 기록이 쌓일수록 소통은 명확해지고, 대응은 빨라지며, 매장 운영은 더 단단해집니다.</p>
        <div className="impact-note"><Icon name="check" size={18}/> 감에 의존하던 운영을 데이터 기반 운영으로</div>
      </div>
      <div className="impact-metrics">
        <article><strong>↓</strong><div><em>전달 누락 감소</em><p>흩어진 소통을 하나의 앱으로 통합합니다.</p></div></article>
        <article><strong>↗</strong><div><em>대응 속도 향상</em><p>이슈 발생 즉시 관리자와 직원이 확인합니다.</p></div></article>
        <article><strong>◎</strong><div><em>반복 문제 파악</em><p>품절, 고장, 고객 불편의 패턴을 찾습니다.</p></div></article>
        <article><strong>▦</strong><div><em>운영 데이터 축적</em><p>처리 과정과 결과가 매장의 자산이 됩니다.</p></div></article>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="cta">
      <span className="cta-orb one"/><span className="cta-orb two"/>
      <BrandMark light/>
      <span>STORE OPERATIONS, IN ONE FLOW</span>
      <h2>작은 매장의 문제를<br/>더 나은 운영의 시작으로.</h2>
      <p>
        StoreFlow는 현장의 작은 이슈를 놓치지 않고 기록해<br/>
        더 정확하고 효율적인 매장 운영을 만들어갑니다.
      </p>
      <div className="closing-points">
        <span>빠른 기록</span><i/> <span>실시간 공유</span><i/> <span>명확한 처리</span><i/> <span>지속적인 개선</span>
      </div>
    </section>
  );
}

function App() {
  const [showPlanPage, setShowPlanPage] = useState(window.location.hash === '#screens');
  const openedFromLanding = useRef(false);

  const activeSection = useActiveSection(navSectionIds, !showPlanPage);
  useScrollReveal('landing', !showPlanPage);

  useEffect(() => {
    const handleHashChange = () => setShowPlanPage(window.location.hash === '#screens');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const moveToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openPlanPage = () => {
    openedFromLanding.current = !showPlanPage;
    window.location.hash = 'screens';
    setShowPlanPage(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closePlanPage = () => {
    if (openedFromLanding.current) {
      openedFromLanding.current = false;
      window.history.back();
      return;
    }
    window.history.replaceState(null, '', window.location.pathname);
    setShowPlanPage(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (showPlanPage) {
    return <ScreenPlanPage onBack={closePlanPage}/>;
  }

  return (
    <div className="site">
      <Header onMove={moveToSection} onOpenPlan={openPlanPage} activeSection={activeSection}/>
      <main>
        <HeroSection onMove={moveToSection}/>
        <ProblemSection/>
        <FeaturesSection/>
        <DetailFeaturesSection/>
        <ScreenPreviewSection onOpenPlan={openPlanPage}/>
        <CustomersSection/>
        <FlowSection/>
        <ImpactSection/>
        <ClosingSection/>
      </main>
      <Footer onMove={moveToSection}/>
    </div>
  );
}

export default App;
