import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, Github, GraduationCap, Heart, Home, Laptop, Mail, MapPin, Moon, Sparkles, Star, X, Linkedin, Download, Coffee, ExternalLink } from 'lucide-react';
import './style.css';
import Barbie3D from './components/Barbie3D';

const projects = [
  { id:'safeher', name:'SafeHer', type:'Full-stack · Safety platform', year:'2026', description:'A women’s safety platform bringing essential safety resources together, with an AI assistant, emergency support flows, community features and helpful directories.', stack:['React','Node.js','Express','MongoDB','Firebase','Groq AI'], link:'https://github.com/Khushii1602/safeher', accent:'pink', note:'A people-first product built around practical safety tools.' },
  { id:'aqi', name:'Delhi Air Quality Forecasting', type:'AI / ML · Time-series forecasting', year:'2026', description:'A time-series forecasting project exploring next-day AQI prediction from historical Delhi air-quality and environmental data.', stack:['Python','TensorFlow','LSTM','Pandas','Scikit-learn'], link:'https://github.com/Khushii1602/pollution-analysis', accent:'lavender', note:'From environmental data to a forecast that can be explored.' },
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

function Doll({ waving=false }) {
  return <motion.div className={`doll ${waving?'is-waving':''}`} animate={{y:[0,-5,0],rotate:[0,1,0]}} transition={{duration:3.4,repeat:Infinity,ease:'easeInOut'}} aria-label="Illustrated doll character">
    <div className="doll-hair back"/><div className="doll-head"><div className="hair-cap"/><div className="hair-fringe"/><div className="eye eye-left"/><div className="eye eye-right"/><div className="blush blush-left"/><div className="blush blush-right"/><div className="smile"/></div>
    <div className="doll-neck"/><div className="doll-body"><div className="dress-bow"/></div><div className="arm arm-left"/><motion.div className="arm arm-right" animate={waving?{rotate:[-18,-55,-18]}:{rotate:[-8,-12,-8]}} transition={{duration:.8,repeat:waving?Infinity:0}}/><div className="legs"><i/><i/></div><div className="shoes"><i/><i/></div>
  </motion.div>
}

function RoomModal({room,onClose,waving}) {
  const [tab,setTab]=useState('overview');
  if(!room) return null;
  return <AnimatePresence><motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
    <motion.section className="room-modal" initial={{y:35,scale:.97,opacity:0}} animate={{y:0,scale:1,opacity:1}} exit={{y:25,opacity:0}} transition={{type:'spring',stiffness:260,damping:25}}>
      <div className="room-doll-companion">
        <Barbie3D waving={waving} />
      </div>
      <button className="close-btn" onClick={onClose} aria-label="Close"><X size={18}/></button>
      <div className="modal-kicker"><Sparkles size={14}/> STEP INSIDE</div><h2>{room.title}</h2><p className="modal-subtitle">{room.subtitle}</p>
      {room.id==='projects' ? <div className="project-grid">{projects.map(p=><article className={`project-card ${p.accent}`} key={p.id}><div className="project-top"><span>{p.type}</span><span>{p.year}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="chips">{p.stack.map(s=><span key={s}>{s}</span>)}</div><p className="project-note">{p.note}</p><a className="text-link" href={p.link} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={15}/></a></article>)}</div>
      : room.id==='about' ? <div className="modal-copy"><p className="lead">Hi, I’m Khushi — a developer who enjoys turning ideas into thoughtful digital experiences.</p><p>I’m interested in building useful, approachable products across full-stack development and AI/ML. I like learning by making things, exploring how systems fit together and finding the small details that make an interface feel welcoming.</p><div className="quote-card">“Curious by nature. Building one idea at a time.” <Sparkles size={17}/></div></div>
      : room.id==='skills' ? <div className="skill-groups">{[{name:'Frontend',items:['HTML','CSS','JavaScript','React','React Router']},{name:'Backend & Data',items:['Node.js','Express.js','REST APIs','MongoDB','Mongoose','SQL','Firebase Auth']},{name:'AI / ML & Data',items:['Python','TensorFlow','NumPy','Pandas','Scikit-learn','LSTM']},{name:'Tools',items:['Git','GitHub','Vite','VS Code','Jupyter Notebook']}].map(g=><div className="skill-group" key={g.name}><h3>{g.name}</h3><div className="chips">{g.items.map(x=><span key={x}>{x}</span>)}</div></div>)}<p className="small-note">AI/ML is an area I’m actively learning and exploring.</p></div>
      : room.id==='experience' ? <div className="timeline">{[{date:'Aug 2023 – Aug 2027',title:'Indira Gandhi Delhi Technical University for Women',detail:'Education · CGPA 8.04'},{date:'Dec 2025 – Feb 2026',title:'DRDO — CFEES',detail:'Machine Learning Research Intern · AQI time-series forecasting, data preprocessing, feature engineering and exploratory analysis.'},{date:'2024',title:'Technip Scholar',detail:'Scholarship recognition.'},{date:'2020 – 2025',title:'Tutor / Academic Mentor',detail:'Tutoring and supporting students with their learning.'}].map((x,i)=><div className="timeline-item" key={x.title}><span className="timeline-dot"/><div><small>{x.date}</small><h3>{x.title}</h3><p>{x.detail}</p></div></div>)}</div>
      : room.id==='contact' ? <div className="contact-panel"><p className="lead">Have an idea, an opportunity, or just want to say hello?</p><a className="contact-row" href="mailto:j16khushii@gmail.com"><Mail/> j16khushii@gmail.com <ArrowUpRight/></a><a className="contact-row" href="https://www.linkedin.com/in/khushijha162004/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a className="contact-row" href="https://github.com/Khushii1602" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a><div className="resume-actions"><a className="primary-btn" href="/KHUSHI-RESUME.pdf" target="_blank" rel="noreferrer"><Download size={16}/> View Resume <ExternalLink size={14}/></a><a className="secondary-btn" href="/KHUSHI-RESUME.pdf" download="Khushi-Jha-Resume.pdf"><Download size={15}/> Download PDF</a></div></div>
      : <div className="hobby-grid"><div className="hobby-tile"><Moon/><h3>Sleeping</h3><p>Recharging and enjoying slow moments.</p></div><div className="hobby-tile"><BookOpen/><h3>Reading novels</h3><p>Getting lost in stories and different worlds.</p></div><div className="hobby-tile"><MapPin/><h3>Exploring with friends</h3><p>Discovering new places and making memories.</p></div></div>}
      <div className="modal-footer"><span>KHUSHI JHA · PORTFOLIO</span><button onClick={onClose}>Back to the dreamhouse <ArrowLeft size={14}/></button></div>
    </motion.section>
  </motion.div></AnimatePresence>
}

function App(){
const [active, setActive] = useState(null);
const [waving, setWaving] = useState(false);
const [visited, setVisited] = useState(false);
const [zoomingRoom, setZoomingRoom] = useState(null);

const openRoom = (room, event) => {
  const scene = document.querySelector('.house-scene');
  const roomElement = event?.currentTarget?.closest('.house-room');

  // Zoom towards the selected room when its door is clicked
  if (scene && roomElement) {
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
  }, roomElement ? 650 : 0);
};

 const enter=()=>{setVisited(true);setWaving(true);setTimeout(()=>setWaving(false),2200);document.getElementById('house')?.scrollIntoView({behavior:'smooth'});};
 return <main>
  <nav className="nav"><a className="brand" href="#top"><span className="brand-mark">K</span><span>Khushi Jha</span></a><div className="nav-links"><a href="#house">Dreamhouse</a><a href="#rooms">Explore rooms</a><a href="https://github.com/Khushii1602" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a></div><div className="nav-actions"><a className="nav-resume" href="/KHUSHI-RESUME.pdf" target="_blank" rel="noreferrer"><Download size={14}/> Resume</a><a className="nav-contact" href="mailto:j16khushii@gmail.com">Say hello <ArrowUpRight size={14}/></a></div></nav>
  <section className="hero" id="top"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> A LITTLE WORLD MADE BY KHUSHI</div><h1>Welcome to my<br/><em>dreamhouse.</em></h1><p className="hero-role">Full-Stack Developer <span>✦</span> AI/ML Enthusiast</p><p className="hero-desc">A playful little portfolio with a serious love for building things. Come in, explore the rooms and get to know my work.</p><div className="hero-actions"><button className="primary-btn" onClick={enter}>Enter the dreamhouse <ArrowDown size={16}/></button><a className="secondary-btn" href="#rooms">Explore portfolio <ArrowUpRight size={15}/></a></div><div className="hero-footnote"><Sparkles size={14}/> Best explored one room at a time</div></div><div className="hero-art"><div className="sun-disc"/><div className="hero-star star-a">✦</div><div className="hero-star star-b">✧</div><div className="hero-platform"><div className="platform-step"/><div className="platform-base"/></div><Barbie3D waving={waving}/><div className="speech-bubble">{visited?'So happy you’re here!':'Hi, lovely!'} <Heart size={12} fill="currentColor"/></div><div className="hero-caption">YOUR NEXT LITTLE ADVENTURE <span>↗</span></div></div></section>
  <section className="house-section" id="house"><div className="section-heading"><div><div className="eyebrow">THE MAIN ATTRACTION</div><h2>Make yourself <em>at home.</em></h2></div><p>Every room has a little piece of my story.<br/>Pick a door to take a closer look.</p></div>
   <div className="house-scene"><div className="house-roof"><div className="roof-label">KHUSHI’S DREAMHOUSE</div><div className="roof-heart">♡</div></div><div className="house-shell"><div className="house-topline"/><div className="house-room room-bedroom"><div className="room-label">01 · ABOUT</div><div className="window window-round"><span/><i/></div><div className="bed"><div className="pillow"/><div className="blanket"/></div><div className="nightstand"><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[0],e)}><span>About me</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-wardrobe"><div className="room-label">02 · SKILLS</div><div className="wardrobe"><div/><div/><div/></div><div className="mirror"><span/></div><button className="room-door" onClick={(e)=>openRoom(rooms[1],e)}><span>My skills</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-studio"><div className="room-label">03 · PROJECTS</div><div className="studio-window"><i/><i/><i/></div><div className="desk"><div className="monitor"><span>k.</span></div><div className="desk-leg"/></div><button className="room-door" onClick={(e)=>openRoom(rooms[2],e)}><span>Creative studio</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-study"><div className="room-label">04 · EXPERIENCE</div><div className="bookshelf"><i/><i/><i/><i/><i/></div><div className="study-desk"><span/><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[3],e)}><span>Study & work</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-balcony"><div className="room-label">05 · CONTACT</div><div className="arch-window"><span/></div><div className="plant plant-one"><i/><i/><i/></div><div className="plant plant-two"><i/><i/><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[4],e)}><span>Say hello</span><ArrowUpRight size={14}/></button></div>
    <div className="house-room room-reading"><div className="room-label">06 · OFF-DUTY</div><div className="reading-chair"><span/><i/></div><div className="floor-lamp"><i/><b/></div><div className="tiny-table"><i/></div><button className="room-door" onClick={(e)=>openRoom(rooms[5],e)}><span>Beyond coding</span><ArrowUpRight size={14}/></button></div>
   </div><div className="house-foundation"><span>OPEN A ROOM TO EXPLORE</span><span>✦ ✧ ✦</span><span>EST. WITH CURIOSITY</span></div></div>
   <div className="room-legend" id="rooms">{rooms.map((r,i)=><button key={r.id} className="legend-item" onClick={(e)=>openRoom(r,e)}><span className="legend-number">0{i+1}</span><span className="legend-icon"><r.icon size={17}/></span><span className="legend-copy"><b>{r.title}</b><small>{r.subtitle}</small></span><ArrowUpRight size={15}/></button>)}</div>
  </section>
  <section className="closing"><div className="closing-spark">✧</div><div className="eyebrow">THAT’S THE LITTLE TOUR</div><h2>Let’s build something<br/><em>lovely together.</em></h2><a className="primary-btn" href="mailto:j16khushii@gmail.com">Get in touch <Mail size={16}/></a><div className="closing-links"><a href="https://github.com/Khushii1602" target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a><a href="https://www.linkedin.com/in/khushijha162004/" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a><a href="mailto:j16khushii@gmail.com"><Mail size={15}/> Email</a></div></section>
  <footer><span>© 2026 Khushi Jha</span><span>Made with curiosity & a little sparkle <Heart size={12} fill="currentColor"/></span><a href="#top">Back to top ↑</a></footer>
 <RoomModal
  room={active}
  waving={waving}
  onClose={() => setActive(null)}
/>
 </main>
}

createRoot(document.getElementById('root')).render(<App/>);