import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, Github, GraduationCap, Heart, Home, Laptop, Mail, MapPin, Moon, Sparkles, Star, X, Linkedin, Download, Coffee, ExternalLink } from 'lucide-react';
import './style.css';
// The 3D doll pulls in Three.js (~1 MB), so it loads after the page is visible.
const Barbie3DLazy = lazy(() => import('./components/Barbie3D'));
const Barbie3D = (props) => <Suspense fallback={<div className="barbie3d-wrap barbie3d-loading" aria-hidden="true" />}><Barbie3DLazy {...props} /></Suspense>;
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const projects = [
  { id:'safeher', name:'SafeHer', type:'Full-stack · Safety platform', year:'2026', description:'A women’s safety platform with SOS-based GPS location sharing, an AI assistant powered by Groq’s Llama 3.3 70B model, an evidence vault, an anonymous community forum and searchable NGO, police and legal-aid directories.', stack:['React','Node.js','Express','MongoDB','Firebase','Groq AI'], link:'https://github.com/Khushii1602/safeher', demo:'https://safeher-flax.vercel.app', accent:'pink', note:'A people-first product built around practical safety tools.' },
  { id:'aqi', name:'Delhi Air Quality Forecasting', type:'AI / ML · Time-series forecasting', year:'2026', description:'An LSTM model that forecasts next-day AQI from six years of historical Delhi air-quality data, reaching R² above 0.78, with automatic health-advisory classification based on air quality standards.', stack:['Python','TensorFlow','LSTM','Pandas','Scikit-learn'], link:'https://github.com/Khushii1602/pollution-analysis', accent:'lavender', note:'From environmental data to a forecast that can be explored.' },
  { id:'worksphere', name:'WorkSphere', type:'Full-stack · Workspace dashboard', year:'2026', description:'A workspace management prototype designed to organise projects, track tasks and give a clear overview of team activity. The current version includes a responsive React dashboard and an Express API starter.', stack:['React','Vite','JavaScript','Node.js','Express'], link:'https://github.com/Khushii1602/WorkSphere', accent:'cream', note:'An early-stage prototype; database persistence and full authentication are not yet implemented.' },
  { id:'pcos', name:'PCOS Detection', type:'Machine learning · Classification', year:'2024', description:'An academic ML project exploring PCOS classification using clinical and physical health parameters, with data preprocessing, exploratory analysis and comparison of classification algorithms.', stack:['Python','Pandas','NumPy','Scikit-learn'], link:'https://github.com/Khushii1602/pcos-detection', accent:'pink', note:'The notebook reports 94% test accuracy for a tuned Random Forest in this experiment; it is not a clinically validated diagnostic tool.' },
  { id:'chatbot', name:'AI-style Conversational Chatbot', type:'Frontend · Conversational UI', year:'2025', description:'A lightweight conversational interface built with JavaScript, HTML and CSS, using keyword-triggered responses and responsive UI interactions.', stack:['JavaScript','HTML','CSS'], link:'https://github.com/Khushii1602/chatbot', accent:'lavender', note:'A small project focused on interaction design and responsive frontend behaviour.' }
];

const rooms = [
  { id:'about', title:'About Me', subtitle:'Meet the girl behind the code', icon:Heart, room:'bedroom', description:'A little introduction, a few things I care about, and the story behind the work.' },
  { id:'skills', title:'My Skills', subtitle:'The tools on my vanity', icon:Sparkles, room:'wardrobe', description:'A growing toolkit across frontend, backend, databases and AI/ML.' },
  { id:'projects', title:'Projects', subtitle:'The creative studio', icon:Laptop, room:'studio', description:'Five projects, each with a different problem to solve.' },
  { id:'experience', title:'Experience', subtitle:'My study & work corner', icon:BriefcaseBusiness, room:'study', description:'Learning, research, teaching and the milestones along the way.' },
  { id:'contact', title:'Contact', subtitle:'Leave a little note', icon:Mail, room:'balcony', description:'Find me around the web or send me a message.' },
  { id:'beyond', title:'Beyond Coding', subtitle:'My off-duty corner', icon:BookOpen, room:'reading', description:'Novels, slow mornings and exploring with friends.' }
];

function RoomModal({room,onClose,waving}) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;
    dialog?.querySelector('.close-btn')?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !dialog) return;
      // Keep keyboard focus inside the dialog
      const items = dialog.querySelectorAll('a[href],button:not([disabled])');
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; previouslyFocused?.focus?.(); };
  }, [onClose]);
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
    <motion.section ref={dialogRef} className="room-modal" role="dialog" aria-modal="true" aria-labelledby="room-modal-title" initial={{y:35,scale:.97,opacity:0}} animate={{y:0,scale:1,opacity:1}} exit={{y:25,opacity:0}} transition={{type:'spring',stiffness:260,damping:25}}>
      <div className="room-doll-companion">
        <Barbie3D waving={waving} />
      </div>
      <button className="close-btn" onClick={onClose} aria-label="Close"><X size={18}/></button>
      <div className="modal-kicker"><Sparkles size={14}/> STEP INSIDE</div><h2 id="room-modal-title">{room.title}</h2><p className="modal-subtitle">{room.subtitle}</p>
      {room.id==='projects' ? <div className="project-grid">{projects.map(p=><article className={`project-card ${p.accent} ${p.demo?'featured':''}`} key={p.id}><div className="project-top"><span>{p.type}</span><span>{p.year}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="chips">{p.stack.map(s=><span key={s}>{s}</span>)}</div><p className="project-note">{p.note}</p><div className="project-links">{p.demo && <a className="text-link" href={p.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}<a className="text-link" href={p.link} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={15}/></a></div></article>)}</div>
      : room.id==='about' ? <div className="modal-copy"><p className="lead">Hi, I’m Khushi — a developer who enjoys turning ideas into thoughtful digital experiences.</p><p>I’m interested in building useful, approachable products across full-stack development and AI/ML. I like learning by making things, exploring how systems fit together and finding the small details that make an interface feel welcoming.</p><div className="quote-card">“Curious by nature. Building one idea at a time.” <Sparkles size={17}/></div></div>
      : room.id==='skills' ? <div className="skill-groups">{[{name:'Languages',items:['JavaScript','Python','C++','C','SQL','HTML','CSS']},{name:'Frontend',items:['React','React Router','REST API integration','Responsive UI']},{name:'Backend & Data',items:['Node.js','Express.js','REST APIs','MongoDB','Mongoose','Firebase Auth']},{name:'AI / ML & Data',items:['Python','TensorFlow','NumPy','Pandas','Scikit-learn','LSTM']},{name:'Tools',items:['Git','GitHub','Vite','VS Code','Jupyter Notebook']}].map(g=><div className="skill-group" key={g.name}><h3>{g.name}</h3><div className="chips">{g.items.map(x=><span key={x}>{x}</span>)}</div></div>)}<p className="small-note">AI/ML is an area I’m actively learning and exploring.</p></div>
      : room.id==='experience' ? <div className="timeline">{[{date:'Aug 2023 – Aug 2027',title:'Indira Gandhi Delhi Technical University for Women',detail:'Education · CGPA 8.04'},{date:'Dec 2025 – Feb 2026',title:'DRDO — CFEES',detail:'Machine Learning Research Intern · AQI time-series forecasting, data preprocessing, feature engineering and exploratory analysis.'},{date:'2024',title:'Technip Scholar',detail:'Scholarship recognition.'},{date:'2020 – 2025',title:'Tutor / Academic Mentor',detail:'Tutoring and supporting students with their learning.'}].map((x,i)=><div className="timeline-item" key={x.title}><span className="timeline-dot"/><div><small>{x.date}</small><h3>{x.title}</h3><p>{x.detail}</p></div></div>)}</div>
      : room.id==='contact' ? <div className="contact-panel"><p className="lead">Have an idea, an opportunity, or just want to say hello?</p><a className="contact-row" href="mailto:j16khushii@gmail.com"><Mail/> j16khushii@gmail.com <ArrowUpRight/></a><a className="contact-row" href="https://www.linkedin.com/in/khushijha162004/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a className="contact-row" href="https://github.com/Khushii1602" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a><div className="resume-actions"><a className="primary-btn" href="/KHUSHI-RESUME.pdf" target="_blank" rel="noreferrer"><Download size={16}/> View Resume <ExternalLink size={14}/></a><a className="secondary-btn" href="/KHUSHI-RESUME.pdf" download="Khushi-Jha-Resume.pdf"><Download size={15}/> Download PDF</a></div></div>
      : <div className="hobby-grid"><div className="hobby-tile"><Moon/><h3>Sleeping</h3><p>Recharging and enjoying slow moments.</p></div><div className="hobby-tile"><BookOpen/><h3>Reading novels</h3><p>Getting lost in stories and different worlds.</p></div><div className="hobby-tile"><MapPin/><h3>Exploring with friends</h3><p>Discovering new places and making memories.</p></div></div>}
      <div className="modal-footer"><span>KHUSHI JHA · PORTFOLIO</span><button onClick={onClose}>Back to the dreamhouse <ArrowLeft size={14}/></button></div>
    </motion.section>
  </motion.div>
}

function App(){
const [active, setActive] = useState(null);
const [waving, setWaving] = useState(false);
const [visited, setVisited] = useState(false);
const [zoomingRoom, setZoomingRoom] = useState(null);

const openRoom = (room, event) => {
  const scene = document.querySelector('.house-scene');
  const roomElement = event?.currentTarget?.closest('.house-room');

  const animate = !prefersReducedMotion();
  if (window.location.hash !== `#${room.id}`) history.replaceState(null, '', `#${room.id}`);

  // Zoom towards the selected room when its door is clicked
  if (animate && scene && roomElement) {
    const sceneRect = scene.getBoundingClientRect();
    const roomRect = roomElement.getBoundingClientRect();

    const x =
      ((roomRect.left + roomRect.width / 2 - sceneRect.left) /
        sceneRect.width) * 100;

    const y =
      ((roomRect.top + roomRect.height / 2 - sceneRect.top) /
        sceneRect.height) * 100;

    scene.style.setProperty('--zoom-origin', `${x}% ${y}%`);
    scene.classList.add('is-zooming');
  }

  // Welcome the visitor with a wave
  setWaving(true);
  window.setTimeout(() => setWaving(false), 2200);

  setZoomingRoom(room.id);

  window.setTimeout(() => {
    setActive(room);
    setZoomingRoom(null);
    scene?.classList.remove('is-zooming');
  }, animate && roomElement ? 650 : 0);
};

const closeRoom = React.useCallback(() => {
  setActive(null);
  if (rooms.some(r => `#${r.id}` === window.location.hash)) history.replaceState(null, '', window.location.pathname + window.location.search);
}, []);

// Fade sections in as they scroll into view
useEffect(() => {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-visible')); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } }), { threshold: 0.15 });
  els.forEach(el => io.observe(el));
  return () => io.disconnect();
}, []);

// Open a room straight from a shared link such as /#projects
useEffect(() => {
  const fromHash = () => { const r = rooms.find(r => `#${r.id}` === window.location.hash); if (r) setActive(r); };
  fromHash();
  window.addEventListener('hashchange', fromHash);
  return () => window.removeEventListener('hashchange', fromHash);
}, []);

 const enter=()=>{setVisited(true);setWaving(true);setTimeout(()=>setWaving(false),2200);document.getElementById('house')?.scrollIntoView({behavior:prefersReducedMotion()?'auto':'smooth'});};
 return <MotionConfig reducedMotion="user"><main>
  <nav className="nav"><a className="brand" href="#top"><span className="brand-mark">K</span><span>Khushi Jha</span></a><div className="nav-links"><a href="#house">Dreamhouse</a><a href="#rooms">Explore rooms</a><a href="https://github.com/Khushii1602" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a></div><div className="nav-actions"><a className="nav-resume" href="/KHUSHI-RESUME.pdf" target="_blank" rel="noreferrer"><Download size={14}/> Resume</a><a className="nav-contact" href="mailto:j16khushii@gmail.com">Say hello <ArrowUpRight size={14}/></a></div></nav>
  <section className="hero" id="top"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> A LITTLE WORLD MADE BY KHUSHI</div><h1>Welcome to my<br/><em>dreamhouse.</em></h1><p className="hero-role">Full-Stack Developer <span>✦</span> AI/ML Enthusiast</p><p className="hero-desc">A playful little portfolio with a serious love for building things. Come in, explore the rooms and get to know my work.</p><div className="hero-actions"><button className="primary-btn" onClick={enter}>Enter the dreamhouse <ArrowDown size={16}/></button><a className="secondary-btn" href="#rooms">Explore portfolio <ArrowUpRight size={15}/></a></div><div className="hero-highlights"><span><b>ML Research Intern</b> DRDO · CFEES</span><span><b>5</b> projects built</span><span><b>B.Tech</b> IGDTUW · 2027</span></div><div className="hero-footnote"><Sparkles size={14}/> Best explored one room at a time</div></div><div className="hero-art"><div className="sun-disc"/><span className="twinkle t1">✦</span><span className="twinkle t2">✧</span><span className="twinkle t3">✦</span><span className="twinkle t4">✧</span><div className="hero-star star-a">✦</div><div className="hero-star star-b">✧</div><div className="hero-platform"><div className="platform-step"/><div className="platform-base"/></div><Barbie3D waving={waving} paused={!!active} fov={30}/><div className="speech-bubble">{visited?'So happy you’re here!':'Hi, lovely!'} <Heart size={12} fill="currentColor"/></div><div className="hero-caption">YOUR NEXT LITTLE ADVENTURE <span>↗</span></div></div></section>
  <section className="house-section" id="house"><div className="section-heading reveal"><div><div className="eyebrow">THE MAIN ATTRACTION</div><h2>Make yourself <em>at home.</em></h2></div><p>Every room has a little piece of my story. <br/>Pick a door to take a closer look.</p></div>
   <div className="reveal house-reveal"><div className="house-scene"><div className="house-roof"><div className="roof-label">KHUSHI’S DREAMHOUSE</div><div className="roof-heart">♡</div></div><div className="house-shell"><div className="house-topline"/><div className="house-room room-bedroom"><div className="room-label">01 · ABOUT</div><div className="window window-round"><span/><i/></div><div className="bed"><div className="pillow"/><div className="blanket"/></div><div className="nightstand"><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[0],e)}><span>About me</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-wardrobe"><div className="room-label">02 · SKILLS</div><div className="wardrobe"><div/><div/><div/></div><div className="mirror"><span/></div><button className="room-door" onClick={(e)=>openRoom(rooms[1],e)}><span>My skills</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-studio"><div className="room-label">03 · PROJECTS</div><div className="studio-window"><i/><i/><i/></div><div className="desk"><div className="monitor"><span>k.</span></div><div className="desk-leg"/></div><button className="room-door" onClick={(e)=>openRoom(rooms[2],e)}><span>Creative studio</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-study"><div className="room-label">04 · EXPERIENCE</div><div className="bookshelf"><i/><i/><i/><i/><i/></div><div className="study-desk"><span/><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[3],e)}><span>Study & work</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-balcony"><div className="room-label">05 · CONTACT</div><div className="arch-window"><span/></div><div className="plant plant-one"><i/><i/><i/></div><div className="plant plant-two"><i/><i/><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[4],e)}><span>Say hello</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-reading"><div className="room-label">06 · OFF-DUTY</div><div className="reading-chair"><span/><i/></div><div className="floor-lamp"><i/><b/></div><div className="tiny-table"><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[5],e)}><span>Beyond coding</span><ArrowUpRight size={14}/></button></div>
   </div><div className="house-foundation"><span>OPEN A ROOM TO EXPLORE</span><span>✦ ✧ ✦</span><span>EST. WITH CURIOSITY</span></div></div>
   </div><div className="room-legend reveal" id="rooms">{rooms.map((r,i)=><button key={r.id} className="legend-item" onClick={(e)=>openRoom(r,e)}><span className="legend-number">0{i+1}</span><span className="legend-icon"><r.icon size={17}/></span><span className="legend-copy"><b>{r.title}</b><small>{r.subtitle}</small></span><ArrowUpRight size={15}/></button>)}</div>
  </section>
  <section className="closing"><span className="twinkle t1">✦</span><span className="twinkle t2">✧</span><span className="twinkle t3">✦</span><div className="closing-spark">✧</div><div className="reveal closing-inner"><div className="eyebrow">THAT’S THE LITTLE TOUR</div><h2>Let’s build something<br/><em>lovely together.</em></h2><a className="primary-btn" href="mailto:j16khushii@gmail.com">Get in touch <Mail size={16}/></a><div className="closing-links"><a href="https://github.com/Khushii1602" target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a><a href="https://www.linkedin.com/in/khushijha162004/" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a><a href="mailto:j16khushii@gmail.com"><Mail size={15}/> Email</a></div></div></section>
  <footer><span>© 2026 Khushi Jha</span><span>Made with curiosity & a little sparkle <Heart size={12} fill="currentColor"/></span><a href="#top">Back to top ↑</a></footer>
 <AnimatePresence>{active && <RoomModal key={active.id} room={active} waving={waving} onClose={closeRoom} />}</AnimatePresence>
 </main></MotionConfig>
}

createRoot(document.getElementById('root')).render(<App/>);