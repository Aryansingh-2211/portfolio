import {motion,animate,useInView} from 'framer-motion';
import {useEffect,useRef,useState} from 'react';
import {Github,Linkedin,Mail} from 'lucide-react';
import {profile} from '../data/portfolio';
export const Reveal=({children,delay=0,className=''})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.5,delay}}>{children}</motion.div>;
export const Section=({id,title,children})=><section id={id} className="mx-auto max-w-6xl px-5 py-20"><Reveal><h2 className="mb-10 text-3xl md:text-5xl">{title}</h2></Reveal>{children}</section>;
export function Count({to}){const r=useRef(),seen=useInView(r,{once:true}),[n,set]=useState(0);
useEffect(()=>{if(!seen)return;const a=animate(0,to,{duration:1.2,onUpdate:v=>set(Math.round(v))});return()=>a.stop()},[seen,to]);return <span ref={r}>{n}</span>}
export const Socials=()=><div className="flex gap-3">{[[Github,profile.github,'GitHub'],[Linkedin,profile.linkedin,'LinkedIn'],[Mail,`mailto:${profile.email}`,'Email']].map(([I,href,label])=><a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="glass p-3 transition hover:-translate-y-1 hover:text-amber"><I size={20}/></a>)}</div>;
