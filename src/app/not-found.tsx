import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-28 text-center">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c10] text-left text-white/80 shadow-[var(--shadow)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="terminal p-5">
          <div>
            <span className="text-[#7cc8ff]">guest@nikhil</span> <span className="text-white/40">~$</span> cd this-page
          </div>
          <div className="text-[#ff7a7a]">cd: no such file or directory (404)</div>
          <div className="mt-2">
            <span className="text-[#7cc8ff]">guest@nikhil</span> <span className="text-white/40">~$</span> <span className="terminal-caret" />
          </div>
        </div>
      </div>
      <h1 className="section-title mt-12">
        This page took a <em>wrong turn</em>.
      </h1>
      <p className="mt-4 max-w-md text-muted">The page you requested doesn&apos;t exist, or the project has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Return home
        </Link>
        <Link href="/projects" className="btn">
          Browse projects
        </Link>
      </div>
    </main>
  );
}
