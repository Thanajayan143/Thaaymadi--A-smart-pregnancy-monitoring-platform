import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function Brand(){return <Link to="/" className="brand" aria-label="தாய்மடி home"><span className="brand-mark"><Heart size={23}/></span><div><div className="brand-name">தாய்மடி</div><div className="brand-caption">Smart pregnancy care</div></div></Link>;}
