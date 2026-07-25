import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Icon from '../components/common/Icon';
import useScrollReveal from '../hooks/useScrollReveal';
import './ScreenPlanPage.css';

const screens = [
  { number: '01', type: 'splash', title: '시작 화면', description: '브랜드 첫인상과 서비스 핵심 메시지를 전달합니다.' },
  { number: '02', type: 'login', title: '로그인', description: '사장님과 직원이 같은 진입점에서 역할에 맞게 시작합니다.' },
  { number: '03', type: 'join', title: '매장 참여', description: '6자리 참여 코드로 직원이 매장에 간편하게 연결됩니다.' },
  { number: '04', type: 'home', title: '홈 대시보드', description: '오늘의 진행 이슈, 완료 건수와 공지를 한눈에 확인합니다.' },
  { number: '05', type: 'issues', title: '이슈 보드', description: '접수부터 완료까지 모든 현장 문제를 상태별로 봅니다.' },
  { number: '06', type: 'create', title: '이슈 등록', description: '사진과 짧은 메모, 유형 선택으로 10초 안에 기록합니다.' },
  { number: '07', type: 'detail', title: '이슈 상세', description: '담당자와 처리 과정, 사진, 댓글 이력을 확인합니다.' },
  { number: '08', type: 'notice', title: '공지 목록', description: '고정 공지와 읽음 여부를 직원 모두에게 공유합니다.' },
  { number: '09', type: 'attendance', title: '근태 관리', description: '출퇴근 기록과 오늘 근무자를 빠르게 확인합니다.' },
  { number: '10', type: 'store', title: '매장 관리', description: '매장 정보와 직원 참여 코드를 사장님이 관리합니다.' },
  { number: '11', type: 'insight', title: '운영 리포트', description: '유형과 시간대별 이슈 패턴을 운영 개선에 활용합니다.' },
  { number: '12', type: 'profile', title: '내 정보', description: '역할, 소속 매장과 알림 설정을 관리합니다.' },
];

function PhoneHeader({ label, back = false }) {
  return (
    <div className="wf-header">
      <span>{back ? '‹' : 'StoreFlow'}</span><b>{label}</b><i>•••</i>
    </div>
  );
}

function BottomTabs({ active = 0 }) {
  return (
    <div className="wf-tabs">
      {['⌂', '◇', '□', '◷'].map((item, index) => <i key={item} className={index === active ? 'on' : ''}>{item}</i>)}
    </div>
  );
}

function ScreenMockup({ type }) {
  if (type === 'splash') return (
    <div className="wf-screen splash-screen">
      <img src="/images/storeflow-logo.png" alt=""/><h4>StoreFlow</h4>
      <p>매장 운영의 흐름을 바꾸다</p><span/>
    </div>
  );

  if (type === 'login') return (
    <div className="wf-screen form-screen">
      <div className="wf-mini-brand"><img src="/images/storeflow-logo.png" alt=""/> StoreFlow</div>
      <h4>다시 만나 반가워요!</h4><p>계정으로 매장에 접속하세요.</p>
      <label>이메일</label><i/><label>비밀번호</label><i/><button>로그인</button><small>계정이 없나요? 회원가입</small>
    </div>
  );

  if (type === 'join') return (
    <div className="wf-screen">
      <PhoneHeader label="매장 참여" back/>
      <div className="wf-center-icon"><Icon name="store"/></div><h4 className="center">함께 일할 매장에<br/>참여해 보세요</h4>
      <p className="center">사장님께 받은 참여 코드를 입력하세요.</p>
      <div className="code-box"><b>A</b><b>2</b><b>B</b><b>7</b><b>C</b><b>D</b></div><button className="wf-primary">매장 참여하기</button>
    </div>
  );

  if (type === 'home') return (
    <div className="wf-screen">
      <PhoneHeader label="모닝 브루 카페"/>
      <div className="wf-hero"><small>오늘의 매장</small><h4>좋은 아침이에요!</h4><div><b>2<small>진행</small></b><b>12<small>완료</small></b><b>3<small>공지</small></b></div></div>
      <h5>빠른 실행</h5><div className="wf-quick"><span>⚡ 이슈 등록</span><span>□ 공지 작성</span></div>
      <h5>최근 이슈</h5><IssueRow title="시럽 재고 부족" status="접수"/><IssueRow title="제빙기 확인" status="진행"/>
      <BottomTabs/>
    </div>
  );

  if (type === 'issues') return (
    <div className="wf-screen">
      <PhoneHeader label="이슈 보드"/><div className="wf-page-title"><div><small>ISSUE BOARD</small><h4>현장 이슈</h4></div><b>＋</b></div>
      <div className="wf-filter"><span>전체 8</span><span>진행 3</span><span>완료 5</span></div>
      <IssueRow title="바닐라 시럽 재고 부족" status="접수"/><IssueRow title="제빙기 소음 확인" status="진행"/><IssueRow title="오픈 점검 완료" status="완료"/><IssueRow title="테라스 조명 교체" status="접수"/>
      <BottomTabs active={1}/>
    </div>
  );

  if (type === 'create') return (
    <div className="wf-screen">
      <PhoneHeader label="새 이슈 등록" back/><h4>어떤 문제가 생겼나요?</h4><p>사진과 짧은 설명이면 충분해요.</p>
      <div className="photo-box"><Icon name="camera"/><b>사진 추가</b><small>현장 상황을 바로 남겨주세요</small></div>
      <label className="wf-label">이슈 유형</label><div className="wf-chips"><span>재고</span><span>시설</span><span>위생</span><span>고객</span></div>
      <label className="wf-label">간단한 설명</label><div className="wf-textarea"/><button className="wf-primary">이슈 등록하기</button>
    </div>
  );

  if (type === 'detail') return (
    <div className="wf-screen">
      <PhoneHeader label="이슈 상세" back/><div className="detail-status"><span>재고</span><em>처리 중</em></div>
      <h4>바닐라 시럽 재고 부족</h4><p>피크 타임 전에 새 제품 확인이 필요합니다.</p>
      <div className="detail-photo"><Icon name="camera"/></div>
      <div className="assignee"><i>김</i><div><small>담당자</small><b>김하늘</b></div><em>변경</em></div>
      <h5>처리 타임라인</h5><div className="timeline"><i/><p><b>처리 시작</b><small>10분 전 · 박준호</small></p></div><div className="timeline"><i/><p><b>이슈 등록</b><small>18분 전 · 김하늘</small></p></div>
    </div>
  );

  if (type === 'notice') return (
    <div className="wf-screen">
      <PhoneHeader label="매장 공지"/><div className="wf-page-title"><div><small>NOTICE</small><h4>전달사항</h4></div><b>＋</b></div>
      <div className="notice-item pin"><span>고정</span><h5>주말 오픈 근무 안내</h5><p>테라스와 원두 재고를 먼저 확인해 주세요.</p><small>3명 모두 읽음</small></div>
      <div className="notice-item"><h5>신메뉴 레시피 변경</h5><p>복숭아 아이스티 레시피가 변경됐습니다.</p><small>2/3명 읽음</small></div>
      <div className="notice-item"><h5>다음 주 근무표</h5><p>변경 요청은 금요일까지 남겨주세요.</p><small>1/3명 읽음</small></div><BottomTabs active={2}/>
    </div>
  );

  if (type === 'attendance') return (
    <div className="wf-screen">
      <PhoneHeader label="근태"/><h4>오늘의 근무</h4><p>출퇴근 기록을 간편하게 남겨요.</p>
      <div className="clock-card"><Icon name="clock"/><small>현재 시간</small><b>09:41</b><button>출근 기록하기</button></div>
      <h5>오늘 근무자</h5><StaffRow name="김하늘" time="09:00 - 15:00" active/><StaffRow name="박준호" time="15:00 - 21:00"/>
      <BottomTabs active={3}/>
    </div>
  );

  if (type === 'store') return (
    <div className="wf-screen">
      <PhoneHeader label="매장 관리"/><h4>모닝 브루 카페</h4><p>서울시 마포구 월드컵로 12</p>
      <div className="store-image"><Icon name="store" size={32}/></div>
      <div className="info-row"><span>업종</span><b>개인 카페</b></div><div className="info-row"><span>전화</span><b>02-123-4567</b></div>
      <div className="join-panel"><small>직원 참여 코드</small><b>A2B7CD</b><button>코드 복사</button></div>
      <button className="wf-outline">매장 정보 수정</button>
    </div>
  );

  if (type === 'insight') return (
    <div className="wf-screen">
      <PhoneHeader label="운영 리포트"/><h4>이번 주 운영 흐름</h4><p>반복되는 현장 문제를 확인하세요.</p>
      <div className="report-summary"><b>24<small>전체 이슈</small></b><b className="down">-23%<small>지난주 대비</small></b></div>
      <h5>요일별 이슈</h5><div className="wf-chart">{[35,58,42,75,62,45,25].map((h, i)=><i key={i} style={{height:`${h}%`}}/>)}</div>
      <h5>많이 발생한 유형</h5><div className="rank"><b>1</b><span>재고 부족</span><em>8건</em></div><div className="rank"><b>2</b><span>시설 점검</span><em>5건</em></div>
    </div>
  );

  return (
    <div className="wf-screen">
      <PhoneHeader label="내 정보"/><div className="profile-top"><i>이</i><h4>Portfolio Developer</h4><p>모닝 브루 카페 · 사장님</p></div>
      <div className="profile-menu"><span>내 계정 정보</span><b>›</b></div><div className="profile-menu"><span>소속 매장 관리</span><b>›</b></div><div className="profile-menu"><span>알림 설정</span><b>›</b></div><div className="profile-menu"><span>서비스 이용 안내</span><b>›</b></div>
      <button className="logout">로그아웃</button>
    </div>
  );
}

function IssueRow({ title, status }) {
  return <div className="wf-issue"><i>!</i><div><b>{title}</b><small>방금 전 · 매장 운영</small></div><em>{status}</em></div>;
}

function StaffRow({ name, time, active }) {
  return <div className="wf-staff"><i>{name[0]}</i><div><b>{name}</b><small>{time}</small></div><em className={active ? 'active' : ''}>{active ? '근무 중' : '예정'}</em></div>;
}

export default function ScreenPlanPage({ onBack }) {
  useScrollReveal('plan');

  const moveTo = (id) => {
    if (id === 'top') onBack();
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site plan-site">
      <Header onMove={moveTo} onOpenPlan={() => window.scrollTo({ top: 0, behavior: 'smooth' })} isPlanPage/>
      <main>
        <section className="plan-hero">
          <span>STOREFLOW UI BLUEPRINT</span>
          <h1>StoreFlow의 12가지<br/>핵심 화면 구상도</h1>
          <p>현장에서 복잡한 설명 없이 바로 사용할 수 있도록,<br/>하나의 행동에 하나의 목적을 담아 화면을 설계했습니다.</p>
          <div><span><b>12</b>핵심 화면</span><span><b>4</b>하단 메뉴</span><span><b>10초</b>이슈 등록 목표</span></div>
        </section>
        <section className="plan-grid-section">
          <div className="plan-intro"><span>SCREEN FLOW</span><h2>사용자의 하루를 따라가는<br/>모바일 화면 설계</h2><p>시작과 매장 참여부터 기록, 공유, 처리, 분석까지 자연스러운 순서로 구성했습니다.</p></div>
          <div className="screen-plan-grid">
            {screens.map((screen) => (
              <article key={screen.number}>
                <div className="plan-card-head"><span>{screen.number}</span><div><h3>{screen.title}</h3><p>{screen.description}</p></div></div>
                <div className="wireframe-phone"><div className="wf-status"><span>9:41</span><i/><span>● ◔</span></div><ScreenMockup type={screen.type}/></div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer onMove={onBack}/>
    </div>
  );
}
