import {Link} from 'react-router-dom';
export default function LandingPage(){
  return <main className="mx-auto max-w-4xl px-6 py-16">
    <h1 className="text-5xl font-bold tracking-tight">Code Together. Build Better.</h1>
    <p className="mt-4 max-w-xl text-base text-muted">A shared code editor for teams. Edit the same file, see each other’s cursors, and keep your project in one workspace.</p>
    <div className="mt-6 flex gap-3"><Link className="btn primary" to="/register">Get started</Link><Link className="btn" to="/login">Sign in</Link></div>
    <pre className="panel mt-12 overflow-x-auto">{'public class Main {\n  // two cursors, one file\n}'}</pre>
    <p className="mt-6 text-muted">Java, Python, JavaScript, TypeScript, C++, HTML, CSS, SQL and JSON.</p>
  </main>;
}
