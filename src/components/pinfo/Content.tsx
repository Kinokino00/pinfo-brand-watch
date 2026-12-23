import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowRight, Search, ArrowUpRight, Mail, Check, Plus } from 'lucide-react';
import type { ReactNode } from 'react';

export const headline = '你在意的品牌，消息都在這！';
export const subheading = 'AI 持續替你留意品牌消息，特價、新品、快閃店，一有消息就寄信給你。';
export const styles = [
  { key: 'a', name: '溫暖編輯風', description: '像翻開一本生活雜誌，讓喜歡的消息成為日常。', path: '/style-a', tags: '奶油米色・襯線字體・靜物插畫' },
  { key: 'b', name: '晴空慢生活', description: '留一片晴朗的空間，等喜歡的品牌消息輕輕到來。', path: '/style-b', tags: '天空漸層・置中留白・漂浮卡片' },
  { key: 'c', name: '俐落情報格', description: '把每一種品牌情報，放進剛剛好的格子裡。', path: '/style-c', tags: '清爽白底・鮮明紫色・模組格線' },
  { key: 'd', name: '城市新鮮誌', description: '像走進台北街頭，轉個彎就遇見新鮮事。', path: '/style-d', tags: '大膽色塊・超大字體・街頭插畫' },
] as const;
export type StyleKey = 'a' | 'b' | 'c' | 'd';
export function NewsIcon({ kind, size = 28 }: { kind: number; size?: number }) {
  const paths = [<><path d="M4 5h10l7 7-9 9-8-8Z"/><circle cx="9" cy="10" r="1"/><path d="m12 10 4 4m-4 2 4-6"/></>, <><path d="m12 2 2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5Z"/><path d="M20 3v4m-2-2h4"/></>, <><path d="M3 9h18l-3-5H6Z"/><path d="M5 9v11h14V9M9 20v-7h6v7M3 9c0 4 4 4 4 0 0 4 5 4 5 0 0 4 5 4 5 0 0 4 4 4 4 0"/></>, <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2M5 3 3 5"/></>, <><path d="M4 10h16v11H4Zm-1-4h18v4H3ZM12 6v15"/><path d="M12 6C3 6 5-2 9 3Zm0 0c9 0 7-8 3-3Z"/></>, <><path d="M5 6h14v15H5Zm-2 0 3-3h12l3 3M9 10l6 6m0-6-6 6"/></>];
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}
export const news = ['特價', '新品', '快閃店', '期間限定', '週年慶', '停產'];
export function Navbar() { return <header className="navbar wrap"><Link to="/" className="wordmark" aria-label="Pinfo，返回設計比較">Pinfo<span className="wordmark-dot">.</span></Link><nav aria-label="主選單"><a href="#how">怎麼運作</a><a href="#faq">常見問題</a><Link to="/login" className="nav-login">登入<ArrowUpRight size={15}/></Link></nav></header>; }
export function Headline() { return <h1 aria-label={headline}><span>你在意的品牌，</span><span>消息都在這！</span></h1>; }
export function SearchCTA() { const navigate = useNavigate(); return <div className="search-cta"><div className="brand-search"><Search size={20} aria-hidden="true"/><input aria-label="輸入你想追的品牌" placeholder="輸入你想追的品牌" readOnly onClick={() => navigate({ to: '/login' })} onKeyDown={e => { if (e.key === 'Enter') void navigate({ to: '/login' }); }}/><Link to="/login" aria-label="搜尋品牌"><ArrowRight size={21}/></Link></div><Link to="/login" className="button primary">免費試用一個月<ArrowUpRight size={19}/></Link><small><Check size={14}/>第一個月免費，先找到你的喜歡。</small></div>; }
export function NewsCard({ kind, className = '' }: { kind: number; className?: string }) { return <div className={`news-float ${className}`}><div className="float-icon"><NewsIcon kind={kind}/></div><div><span className="float-label">{news[kind]}消息</span><strong>{['喜歡的清單，剛好特價', '你的下一個新喜歡', '週末，來點新發現', '只在這段時間相遇', '把週年好消息收進來', '最後一次，好好把握'][kind]}</strong><small>範例品牌 · 示意消息</small></div><span className="notification-dot"/></div>; }
export function EmailPreview() { return <div className="email-preview"><div className="email-toolbar"><div className="window-dots"><i/><i/><i/></div><span><Mail size={14}/>你的收件匣</span><span className="demo-label">示意畫面</span></div><div className="email-body"><div className="email-sender"><div className="sender-avatar">P.</div><div><strong>Pinfo 品牌消息</strong><small>寄給：你</small></div><span>剛剛</span></div><h3>你追蹤的範例品牌，有新消息！</h3><p>嗨，你喜歡的品牌，今天有一件值得留意的小事。</p><div className="email-news"><NewsIcon kind={0} size={32}/><div><span>特價消息</span><h4>範例品牌｜精選好物限時優惠</h4><p>喜歡的日常選物，現在有特價活動。<br/>活動詳情與適用商品，請以品牌官方公告為準。</p></div></div><div className="email-link">查看品牌消息<ArrowUpRight size={15}/></div><div className="email-note">這封信只為你的喜歡而來。<br/>品牌、活動與信件內容皆為示意，並非實際通知。</div></div></div>; }
const faqs = [
 ['可以追蹤哪些品牌？', '從台灣、歐洲、美國，到日本、韓國，不限品類。輸入你喜歡的品牌，就能探索想追蹤的消息。'],
 ['多久會收到一次通知信？', '有符合你偏好的新消息時，才會通知你。不為了寄信而寄信，讓收件匣留給真正想知道的事。'],
 ['品牌消息從哪裡來？', 'AI 會留意品牌公開的官方網站與消息公告，整理重點並附上來源，活動資訊以品牌官方公告為準。'],
 ['第一個月真的免費嗎？', '是的，你可以免費試用一個月，先體驗追蹤品牌與接收消息的方式。此頁為視覺原型，不會建立帳號或收費。'],
];
export function LandingSections({ style }: { style: StyleKey }) { return <>
<section className="news-section wrap"><div className="section-kicker">只收你想知道的</div><h2>每一種心動，都不錯過。</h2><p className="section-description">從一場特價，到一間快閃店，讓品牌的每個新動態找到你。</p><div className="news-types">{news.map((item, i) => <div className="news-type" key={item}><NewsIcon kind={i} size={32}/><span>{item}</span></div>)}</div></section>
<section id="how" className="how-section"><div className="wrap"><div className="section-kicker">怎麼運作</div><h2>你的喜歡，只需要三步。</h2><div className="steps">{[['選品牌', '從日常愛用，到遠方心願。\n輸入品牌，開始你的追蹤清單。'], ['選想收到的消息', '特價、新品，或一場期間限定。\n只留下真正讓你心動的消息。'], ['收到通知信', '剩下的交給 Pinfo。\n有新消息，就送到你的收件匣。']].map(([title, text], i) => <article className="step" key={title}><span className="step-number">0{i + 1}</span><div className="step-icon">{i === 2 ? <Mail size={30}/> : i === 1 ? <NewsIcon kind={1} size={30}/> : <Search size={30}/>}</div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
<section className="inbox-section wrap"><div className="inbox-copy"><div className="section-kicker">為你的喜歡，留一封信</div><h2>不必到處找，<br/>好消息自己來。</h2><p>不用反覆滑動社群，也不用開啟一堆分頁。<br/>Pinfo 替你留意，把值得知道的消息整理成一封信。</p><span className="inbox-check"><Check size={17}/>你的品牌・你的偏好・你的收件匣</span></div><EmailPreview/></section>
<section id="faq" className="faq-section wrap"><div><div className="section-kicker">常見問題</div><h2>你可能也想知道。</h2><p>關於 Pinfo 的一些小事。</p></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={19}/></summary><p>{answer}</p></details>)}</div></section>
<section className="closing"><div className="wrap"><span className="section-kicker">喜歡的事，值得被放在心上</span><h2>{style === 'd' ? '下一個新鮮事，寄給你。' : '讓你的喜歡，有消息。'}</h2><p>品牌消息，不用追著跑。讓 Pinfo 替你留意。</p><Link to="/login" className="button primary">免費試用一個月<ArrowUpRight size={19}/></Link></div></section><footer className="footer wrap"><Link to="/" className="wordmark">Pinfo<span className="wordmark-dot">.</span></Link><span>替你留意，每一個喜歡。</span><small>© 2026 Pinfo · 視覺原型</small></footer></>; }
export function StyleSwitcher({ current }: { current: StyleKey }) { return <nav className="style-switcher" aria-label="切換設計風格"><Link to="/" className="switcher-home" aria-label="返回設計比較">總覽</Link><span/>{styles.map(s => <Link key={s.key} to={s.path} className={current === s.key ? 'active' : ''} aria-label={`設計 ${s.key.toUpperCase()}：${s.name}`} aria-current={current === s.key ? 'page' : undefined}>{s.key.toUpperCase()}</Link>)}</nav>; }
export function PageFrame({ style, children }: { style: StyleKey; children: ReactNode }) { return <div className={`landing theme-${style}`}><Navbar/><main>{children}<LandingSections style={style}/></main><StyleSwitcher current={style}/></div>; }
export function pageMeta(title: string, description = subheading) { return { meta: [{ title: `Pinfo｜${title}` }, { name: 'description', content: description }, { property: 'og:title', content: `Pinfo｜${title}` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
