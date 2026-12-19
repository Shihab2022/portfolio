import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/src/components/sections/hero/navbar";
import Footer from "@/src/components/footer/Footer";
import { CaseStudyView } from "@/src/components/sections/Projects/CaseStudyView";
import { PROJECTS } from "@/src/data/project";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found | Md Shihab Uddin",
    };
  }

  return {
    title: `${project.title} — Case Study | Md Shihab Uddin`,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { id } = await params;
  const index = PROJECTS.findIndex((p) => p.id === id);

  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const prevProject =
    PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br/decreasing from-[#0F172A] via-[#111827] to-[#2563EB]/20 text-slate-100">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[50rem] h-[28rem] bg-blue-600/15 blur-[130px] rounded-full" />
        <div className="absolute top-[30%] -left-24 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370b_1px,transparent_1px),linear-gradient(to_bottom,#1f29370b_1px,transparent_1px)] bg-size-[4rem_4rem]" />
      </div>

      <Navbar />
      <main className="relative z-10">
        <CaseStudyView
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </main>
      <Footer />
    </div>
  );
}
