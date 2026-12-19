import Link from "next/link";
import { ArrowLeft, FolderSearch } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br/decreasing from-[#0F172A] via-[#111827] to-[#2563EB]/20 px-6 text-slate-100">
      <div className="max-w-md w-full rounded-3xl border border-white/10 bg-slate-950/60 backdrop-blur-md p-8 text-center space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
          <FolderSearch className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold text-white">Case Study Not Found</h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          The project you are looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-xs font-bold tracking-wider uppercase text-white transition hover:from-blue-500 hover:to-purple-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Projects
        </Link>
      </div>
    </div>
  );
}
