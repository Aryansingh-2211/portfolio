import {useState} from 'react';
import {profile} from '../data/portfolio';
import {Section,Socials} from './ui';
const KEY=import.meta.env.VITE_WEB3FORMS_KEY;
export default function Contact(){
const [errors,setErrors]=useState({}),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
async function submit(e){e.preventDefault();const form=e.currentTarget,d=Object.fromEntries(new FormData(form)),err={};
for(const k of ['name','email','subject','message'])if(!d[k].trim())err[k]=`Enter your ${k}.`;
if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email))err.email='Enter a valid email address.';
setErrors(err);setStatus('');if(Object.keys(err).length)return;
if(!KEY){location.href=`mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} (${d.email})`)}`;setStatus('Opening your email app. Press send there to finish.');return}
setBusy(true);
try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,access_key:KEY})});const j=await r.json();if(!j.success)throw new Error();form.reset();setStatus('Message sent.')}
catch{setStatus('Message not sent. Try again or email me directly.')}finally{setBusy(false)}}
return <Section id="contact" title="Contact me"><div className="grid gap-8 md:grid-cols-[1fr_1.4fr]"><div><p className="mb-4">Have an internship or project in mind? Write to me.</p><a className="mb-6 block break-all text-teal underline" href={`mailto:${profile.email}`}>{profile.email}</a><Socials/></div>
<form noValidate onSubmit={submit} className="glass space-y-4 p-6">{['name','email','subject','message'].map(k=>{const T=k==='message'?'textarea':'input';return <label key={k} className="block capitalize">{k}<T name={k} type={k==='email'?'email':'text'} rows={k==='message'?5:undefined} aria-invalid={!!errors[k]} className="field mt-1"/>{errors[k]&&<span role="alert" className="text-sm normal-case text-amber">{errors[k]}</span>}</label>})}
<button disabled={busy} className="primary">{busy?'Sending':'Send message'}</button><p aria-live="polite">{status}</p></form></div></Section>}
