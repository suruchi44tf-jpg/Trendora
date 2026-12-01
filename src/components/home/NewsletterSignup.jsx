import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { readStorage, writeStorage } from '../../utils/storage.js';

export default function NewsletterSignup(){
  const [submitted,setSubmitted]=useState(false);
  const submit=(event)=>{event.preventDefault();const form=new FormData(event.currentTarget);const email=String(form.get('email')??'').trim().toLowerCase();const existing=readStorage('trendora-demo-newsletter',[]);writeStorage('trendora-demo-newsletter',[...new Set([...(Array.isArray(existing)?existing:[]),email])]);setSubmitted(true);};
  return <section className="newsletter-section"><div className="newsletter-inner"><div><p className="eyebrow-muted">NOTES FROM THE EDIT</p><h2 className="newsletter-title">Good style.<br/><em>Occasional letters.</em></h2><p className="newsletter-copy">New collections, considered edits, and things worth knowing. Sent only when we have something to say.</p></div><form onSubmit={submit} className="newsletter-form"><label htmlFor="newsletter-email" className="sr-only">Email address</label><input id="newsletter-email" name="email" type="email" required placeholder="Your email address" disabled={submitted}/><button type="submit" disabled={submitted} aria-label="Subscribe to the Trendora newsletter">{submitted?'THANK YOU':'SIGN ME UP'}{!submitted&&<ArrowRight size={15}/>}</button><p role="status" className="newsletter-status">{submitted?'Saved to this browser’s demo newsletter list. No email was sent.':'A little inspiration, no noise. Unsubscribe at any time.'}</p></form></div></section>;
}
