import { Languages } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
export default function LanguagePicker(){const {language,setLanguage}=useLanguage();return <div className="language-picker"><Languages size={18}/><label htmlFor="language" className="sr-only">Interface language</label><select id="language" value={language} onChange={e=>setLanguage(e.target.value as typeof language)}>{[['ta','தமிழ்'],['en','English'],['ml','മലയാളം'],['hi','हिन्दी'],['te','తెలుగు'],['kn','ಕನ್ನಡ']].map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></div>;}
