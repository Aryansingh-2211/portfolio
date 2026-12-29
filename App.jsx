import {MotionConfig} from 'framer-motion';
import {ArrowUp} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import {About,Skills,Projects,Experience} from './components/Sections';
import Contact from './components/Contact';
import {Socials} from './components/ui';
import {profile} from './data/portfolio';
export default function App(){return <MotionConfig reducedMotion="user"><Navbar/><main><Hero/><About/><Skills/><Projects/><Experience/><Contact/></main>
<footer className="border-t border-white/10"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8"><p>© {new Date().getFullYear()} {profile.name}</p><Socials/><a href="#home" className="ghost"><ArrowUp size={16}/>Back to top</a></div></footer></MotionConfig>}
