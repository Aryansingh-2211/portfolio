import {useEffect,useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import {User} from 'lucide-react';
import {profile} from '../data/portfolio';
import {Socials} from './ui';
const up={hidden:{opacity:0,y:30},show:{opacity:1,y:0}};
export default function Hero(){
const [i,set]=useState(0);
useEffect(()=>{const t=setInterval(()=>set(v=>(v+1)%profile.typing.length),2200);return()=>clearInterval(t)},[]);
return <section id="home" className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-12 px-5 pb-10 pt-28">
<div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
<motion.div initial="hidden" animate="show" transition={{staggerChildren:.12}}>
<motion.h1 variants={up} className="text-5xl font-extrabold leading-none sm:text-7xl">Hi, I'm {profile.name}.</motion.h1>
<motion.p variants={up} className="mt-5 text-xl text-teal">{profile.title}</motion.p>
<motion.p variants={up} className="mt-4 max-w-xl text-lg">{profile.intro}</motion.p>
<motion.div variants={up} className="mt-3 h-8 overflow-hidden">I write <AnimatePresence mode="wait"><motion.strong key={i} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} className="inline-block text-amber">{profile.typing[i]}</motion.strong></AnimatePresence></motion.div>
<motion.div variants={up} className="my-7 flex flex-wrap gap-3"><a href="#projects" className="primary">View my projects</a><a href="#contact" className="ghost">Contact me</a></motion.div>
<motion.div variants={up}><Socials/></motion.div></motion.div>
<div className="mx-auto grid aspect-square w-full max-w-xs place-items-center overflow-hidden rounded-[45%_55%_50%_50%] border border-white/15 bg-gradient-to-br from-panel to-teal/20 shadow-[0_0_80px_#5ee0cf33]">
{profile.photo?<img src={profile.photo} alt={profile.name} className="h-full w-full object-cover"/>:<User size={96} aria-label="Profile photo placeholder"/>}</div></div>
<div aria-hidden="true" className="flex items-center gap-3 text-sm font-semibold">
{[['Raw','#d9945f'],['Cleaned','#cfd6f6'],['Ready','#ffd166']].map(([l,c],n)=><div key={l} className={`flex items-center gap-3 ${n<2?'flex-1':''}`}><span style={{color:c,borderColor:c}} className="rounded-lg border px-3 py-1">{l}</span>
{n<2&&<div className="relative h-px flex-1 bg-white/20"><motion.i className="absolute -top-1 h-2 w-2 rounded-full bg-teal shadow-[0_0_12px_#5ee0cf]" animate={{left:['0%','97%']}} transition={{duration:2.4,repeat:Infinity,delay:n*1.2,ease:'linear'}}/></div>}</div>)}</div></section>}
