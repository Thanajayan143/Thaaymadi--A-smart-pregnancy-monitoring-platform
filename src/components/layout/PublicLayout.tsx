import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight,Instagram } from 'lucide-react';
import Brand from '@/components/layout/Brand';
import { INSTAGRAM_URL } from '@/constants/care';
import { useLanguage } from '@/hooks/useLanguage';
export default function PublicLayout({children}:{children:ReactNode}){const {t}=useLanguage();return <><nav className="public-nav"><Brand/><div className="nav-links"><Link to="/">{t('home')}</Link><a href="/#how-it-works">How it works</a><Link to="/contact">{t('contact')}</Link><Link to="/login/doctor">For doctors</Link></div><Link className="btn btn-secondary" to="/login/mom">Sign in <ArrowUpRight size={16}/></Link></nav><main className="public-main">{children}<footer className="footer"><div><Brand/><p className="mt-4 mb-0">Care, connection and clarity. Not a diagnostic medical device.</p></div><div><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><Instagram size={15}/> Developed by SaiNex Technologies</a><p className="mt-2">Academic project context · Sri Sairam Engineering College, Chennai</p><div className="flex gap-4"><Link to="/contact">Contact & Help</Link><Link to="/login/admin">Admin portal</Link></div></div></footer></main></>;}
