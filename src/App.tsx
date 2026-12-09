import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Lightbulb, Users, Handshake, ShieldCheck, Search, Menu, X, Sparkles, GraduationCap, Target, Rocket, ChevronRight } from 'lucide-react';

const features = [
  { icon: GraduationCap, number: '01', title: 'Lider Pasporti', text: 'Talabalar o‘z iqtidorlari, tajribasi va yutuqlarini yagona raqamli profilda namoyish etadi.' },
  { icon: Lightbulb, number: '02', title: 'G‘oya Birjasi', text: 'Innovatsion g‘oyalarni ulashing, ovoz bering va ularni haqiqiy loyihalarga aylantiring.' },
  { icon: Handshake, number: '03', title: 'Homiylar Ko‘prigi', text: 'Loyihalarni mentorlar, hamkorlar va investorlar bilan bog‘laydigan maydon.' },
  { icon: ShieldCheck, number: '04', title: 'Muammolar Banki', text: 'Universitet va jamiyatdagi muammolarni aniqlang, jamoa tuzing va yechim taklif qiling.' },
];
const steps = [
  { icon: Users, title: 'Profilingizni yarating', text: 'Ko‘nikmalaringiz, qiziqishlaringiz va yutuqlaringizni kiriting.' },
  { icon: Target, title: 'Imkoniyatlarni toping', text: 'G‘oyalar, jamoalar va tanlovlar orasidan o‘zingizga mosini tanlang.' },
  { icon: Rocket, title: 'G‘oyani amalga oshiring', text: 'Hamkor toping, mentor bilan ishlang va natijangizni namoyish eting.' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Bosh sahifa');
  const nav = ['Bosh sahifa', 'Imkoniyatlar', 'Qanday ishlaydi', 'Biz haqimizda'];
  const go = (item: string) => { setActive(item); setMenuOpen(false); document.getElementById(item === 'Imkoniyatlar' ? 'imkoniyatlar' : item === 'Qanday ishlaydi' ? 'qanday-ishlaydi' : item === 'Biz haqimizda' ? 'biz-haqimizda' : 'top')?.scrollIntoView({ behavior: 'smooth' }); };
  return <div id="top" className="site-shell">
    <header className="header"><a className="brand" href="#top" onClick={() => setActive('Bosh sahifa')}><span className="brand-mark">SL</span><span>SamDU <b>LIDER</b><small>2.0 · TALABALAR EKOTIZIMI</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => go(item)}>{item}</button>)}</nav>
      <a className="header-cta" href="#imkoniyatlar">Platformani o‘rganish <ArrowUpRight size={16}/></a>
      <button className="menu-toggle" aria-label="Menyuni ochish" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <main>
      <section className="hero"><div className="hero-glow"/><div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} className="eyebrow"><span className="pulse"/> SAMDU TALABALARI UCHUN YANGI AVLOD PLATFORMASI</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .08 }}>Iqtidoring <span>ko‘rinsin.</span><br/>G‘oyang <em>yashasin.</em></motion.h1>
        <p className="hero-description">SamDU Lider — talabalarning salohiyatini ochish, innovatsion g‘oyalarni rivojlantirish va kelajak yetakchilarini birlashtirish uchun yagona raqamli ekotizim.</p>
        <div className="hero-actions"><a className="button-primary" href="#imkoniyatlar">Imkoniyatlarni ko‘rish <ArrowUpRight size={18}/></a><a className="button-secondary" href="#qanday-ishlaydi">Qanday ishlaydi <ChevronRight size={18}/></a></div>
        <div className="hero-proof"><div className="avatar-stack"><i>ST</i><i>IL</i><i>GM</i><i>+</i></div><span><b>Bir joyda — katta imkoniyatlar</b><small>G‘oyadan natijagacha bo‘lgan yo‘l</small></span></div>
      </div><div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="visual-core"><div className="core-symbol">SL<span>✳</span></div><b>Yangi avlod<br/>yetakchilari</b><small>IDEA · TALENT · IMPACT</small></div><div className="float-card card-idea"><span className="float-icon"><Lightbulb size={18}/></span><span><b>Yangi g‘oya</b><small>Imkoniyatlar sari</small></span><span className="live-dot"/></div><div className="float-card card-team"><span className="float-icon blue"><Users size={18}/></span><span><b>Hamkorlik</b><small>Kuchli jamoa</small></span><span className="mini-arrow"><ArrowUpRight size={15}/></span></div><div className="visual-caption">TALABADAN STARTAPGACHA</div></div>
      <div className="hero-bottom"><span>01 / 04</span><span className="bottom-line"/><span>IMKONIYATNI BUGUN BOSHLANG</span></div></section>
      <section className="intro-strip"><Sparkles size={18}/><p>Har bir talabada salohiyat bor. <b>Uni yuzaga chiqarish uchun maydon kerak.</b></p><span>SAMDU LIDER 2.0</span></section>
      <section className="section features-section" id="imkoniyatlar"><div className="section-heading"><div><span className="section-kicker">PLATFORMANING IMKONIYATLARI</span><h2>Salohiyatingiz uchun<br/><em>to‘rtta kuchli yo‘nalish.</em></h2></div><p>O‘zingizni kashf eting, fikrdoshlar bilan birlashing va g‘oyalaringizni amaliy natijaga aylantiring.</p></div>
        <div className="feature-grid">{features.map((f,i)=><motion.article className="feature-card" key={f.number} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="feature-top"><span>{f.number} / 04</span><f.icon size={23}/></div><h3>{f.title}</h3><p>{f.text}</p><a href="#qanday-ishlaydi" aria-label={f.title+' haqida'}><ArrowUpRight size={19}/></a></motion.article>)}</div>
      </section>
      <section className="how-section" id="qanday-ishlaydi"><div className="how-inner"><div className="how-heading"><span className="section-kicker">BOSHLASH OSON</span><h2>G‘oyangizga <em>yo‘l oching.</em></h2><p>Uch oddiy qadamda SamDU Lider hamjamiyatining bir qismiga aylaning.</p></div><div className="steps">{steps.map((s,i)=><div className="step" key={s.title}><div className="step-icon"><s.icon size={22}/><span>0{i+1}</span></div><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></div></section>
      <section className="closing section" id="biz-haqimizda"><div><span className="section-kicker">KELAJAK SIZDAN BOSHLANADI</span><h2>Bugun boshlang.<br/><em>Ertaga yetakchi bo‘ling.</em></h2><p>SamDU Lider — bilim, tashabbus va hamkorlik uchrashadigan makon.</p></div><a className="button-primary" href="https://www.samdu.uz/" target="_blank" rel="noreferrer">SamDU rasmiy sayti <ArrowUpRight size={18}/></a></section>
    </main>
    <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">SL</span><span>SamDU <b>LIDER</b><small>2.0 · TALABALAR EKOTIZIMI</small></span></a><span>© {new Date().getFullYear()} SamDU Lider 2.0. Barcha huquqlar himoyalangan.</span><a href="#top">Yuqoriga qaytish ↑</a></footer>
  </div>;
}
