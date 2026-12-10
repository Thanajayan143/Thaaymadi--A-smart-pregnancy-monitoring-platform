import { Link } from 'react-router-dom';
export default function NotFound(){return <main className="loading"><section className="panel text-center"><div className="eyebrow">PAGE NOT FOUND</div><h1 className="mt-4">Let’s find your way back.</h1><p className="subtle">This page is not available.</p><Link to="/" className="btn">Return home</Link></section></main>;}
