import { useEffect, useState } from 'react';
import Icon from '../common/Icon';

const issues = [
  { title: '바닐라 시럽 재고 부족', meta: '재고 · 3분 전', status: '접수', tone: 'orange' },
  { title: '제빙기 소음 확인 필요', meta: '시설 · 18분 전', status: '처리 중', tone: 'blue' },
  { title: '오픈 체크리스트 완료', meta: '위생 · 오늘 08:41', status: '완료', tone: 'teal' },
];

const toneMark = { orange: '!', blue: '⌁', teal: '✓' };

function IssueMini({ item, action }) {
  return (
    <div className="issue-mini">
      <span className={`issue-icon ${item.tone}`}>{toneMark[item.tone]}</span>
      <div><b>{item.title}</b><small>{item.meta}</small></div>
      {action ? (
        <button className={`status ${item.tone} actionable`} onClick={action}
          aria-label={`${item.title} 처리 완료로 변경`}>
          {item.status}
        </button>
      ) : (
        <em className={`status ${item.tone}`}>{item.status}</em>
      )}
    </div>
  );
}

export default function PhoneDemo() {
  const [tab, setTab] = useState('홈');
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState(false);
  const tabs = ['홈', '이슈', '공지', '근태'];

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(false), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const completeIssue = () => {
    setDone(true);
    setToast(true);
  };

  return (
    <div className="phone-wrap">
      <div className="phone-glow"/>
      <div className="phone">
        <div className="phone-top"><span>9:41</span><span className="dynamic-island"/><span>● ◔</span></div>
        <div className="app-head">
          <div><small>오늘의 매장</small><strong>모닝 브루 카페</strong></div>
          <button aria-label="알림"><Icon name="bell" size={19}/><i/></button>
        </div>

        {tab === '홈' && (
          <div className="app-screen" key="home">
            <div className="app-hero">
              <span>7월 25일 토요일</span><h3>좋은 아침이에요, 사장님!</h3>
              <p>매장은 지금 순조롭게 운영 중이에요.</p>
              <div className="mini-metrics"><b><em>2</em>진행 이슈</b><b><em>12</em>완료</b><b><em>3</em>공지</b></div>
            </div>
            <div className="screen-title"><b>빠른 실행</b><span>전체 보기</span></div>
            <div className="quick-actions">
              <button onClick={() => setTab('이슈')}><Icon name="bolt"/><span><b>이슈 등록</b><small>10초 안에 빠르게</small></span></button>
              <button onClick={() => setTab('공지')}><Icon name="bell"/><span><b>공지 작성</b><small>모두에게 한 번에</small></span></button>
            </div>
            <div className="screen-title"><b>최근 이슈</b><span onClick={() => setTab('이슈')}>더보기</span></div>
            {issues.slice(0, 2).map((item) => <IssueMini key={item.title} item={item}/>)}
          </div>
        )}

        {tab === '이슈' && (
          <div className="app-screen" key="issues">
            <div className="board-heading"><div><small>ISSUE BOARD</small><h3>이슈 보드</h3><p>현장의 문제를 한눈에 확인하세요.</p></div><button>＋</button></div>
            <div className="summary-chips"><span>전체 <b>3</b></span><span>진행 <b>{done ? 1 : 2}</b></span><span>완료 <b>{done ? 2 : 1}</b></span></div>
            {issues.map((item, index) => (
              <IssueMini key={item.title}
                item={index === 1 && done ? {...item, status: '완료', tone: 'teal'} : item}
                action={index === 1 && !done ? completeIssue : null}/>
            ))}
            {!done && <p className="demo-hint"><Icon name="bolt" size={12}/> ‘처리 중’ 배지를 눌러 완료해 보세요</p>}
            {toast && <div className="toast"><Icon name="check" size={16}/> 처리 완료로 변경했어요</div>}
          </div>
        )}

        {tab === '공지' && (
          <div className="app-screen" key="notice">
            <div className="board-heading"><div><small>NOTICE</small><h3>매장 공지</h3><p>중요한 전달사항을 놓치지 않게.</p></div><button>＋</button></div>
            <div className="notice-card pinned"><span>고정 공지</span><h4>주말 오픈 근무 안내</h4><p>오픈 전 테라스와 원두 재고를 확인해 주세요.</p><small>3명 모두 읽음 · 1시간 전</small></div>
            <div className="notice-card"><h4>신메뉴 레시피 업데이트</h4><p>복숭아 아이스티 레시피가 변경되었습니다.</p><small>2/3명 읽음 · 어제</small></div>
          </div>
        )}

        {tab === '근태' && (
          <div className="app-screen" key="attendance">
            <div className="board-heading"><div><small>ATTENDANCE</small><h3>오늘의 근무</h3><p>간단한 터치로 출퇴근을 기록해요.</p></div></div>
            <div className="attendance-card"><div className="clock-face"><Icon name="clock" size={30}/></div><small>현재 시간</small><h3>09:41</h3><button>출근 기록하기</button></div>
            <div className="shift"><span className="avatar">김</span><div><b>김하늘</b><small>09:00 - 15:00</small></div><em>근무 중</em></div>
            <div className="shift"><span className="avatar second">박</span><div><b>박준호</b><small>15:00 - 21:00</small></div><em className="later">예정</em></div>
          </div>
        )}

        <div className="app-tabs">
          {tabs.map((item) => (
            <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>
              <span>{item === '홈' ? '⌂' : item === '이슈' ? '◇' : item === '공지' ? '□' : '◷'}</span>{item}
            </button>
          ))}
        </div>
      </div>
      <div className="float-note note-one"><Icon name="bolt" size={17}/><span><b>10초 이슈 등록</b><small>사진 한 장이면 충분해요</small></span></div>
      <div className="float-note note-two"><span className="check-dot"><Icon name="check" size={14}/></span><span><b>처리 완료</b><small>모두에게 바로 공유됐어요</small></span></div>
    </div>
  );
}
