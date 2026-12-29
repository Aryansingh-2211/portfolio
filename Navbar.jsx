import {useEffect,useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import {Menu,X} from 'lucide-react';
import {profile} from '../data/portfolio';
const ids=['home','about','skills','projects','experience','contact'];
export default function Navbar(){
const [active,setActive]=useState('home'),[open,setOpen]=useState(false);
useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-45% 0px -50% 0px'});
ids.forEach(i=>{const el=document.getElementById(i);el&&o.observe(el)});return()=>o.disconnect()},[]);
const links=key=>ids.map(i=><a key={i} href={`#${i}`} onClick={()=>setOpen(false)} aria-current={active===i?'page':undefined} className={`relative rounded-full px-4 py-2 capitalize ${active===i?'text-white':'hover:text-white'}`}>
{active===i&&<motion.span layoutId={key} className="absolute inset-0 -z-10 rounded-full bg-white/10"/>}{i}</a>);
return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
<nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
<a href="#home" className="font-display text-xl text-white">{profile.name}</a>
<div className="hidden md:flex">{links('desk')}</div>
<button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button></nav>
<AnimatePresence>{open&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="overflow-hidden md:hidden"><div className="flex flex-col p-4">{links('mob')}</div></motion.div>}</AnimatePresence></header>}
