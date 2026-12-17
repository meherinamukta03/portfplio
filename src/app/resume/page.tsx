import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Code2,
  FolderGit2,
  Languages,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profileData, skillsData, educationData, projectsData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Resume | Meherina Mukta - Aspiring Full-Stack Web Developer",
  description:
    "View and download the professional resume of Meherina Mukta, Aspiring Full-Stack Web Developer & CSE Student at Green University of Bangladesh.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top Navigation & Action Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href={profileData.resumeDownloadUrl}
              download="Meherina_Mukta_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 shadow-md shadow-cyan-500/20 transition-all transform hover:-translate-y-0.5 text-sm flex-1 sm:flex-initial"
              title="Download Resume PDF"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 shadow-md transition-all transform hover:-translate-y-0.5 text-sm flex-1 sm:flex-initial"
              title="Open Resume in Google Drive"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span>Open in Drive</span>
            </a>
          </div>
        </div>

        {/* Resume Header Info Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl mb-8 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 mb-3">
                <FileText className="w-3.5 h-3.5" />
                <span>Curriculum Vitae</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {profileData.name}
              </h1>
              <p className="text-lg font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mt-1">
                {profileData.designation}
              </p>
            </div>

            {/* Quick Contact Links */}
            <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{profileData.location}</span>
              </span>
              <a
                href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:text-cyan-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>{profileData.phone}</span>
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                <span>{profileData.email}</span>
              </a>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              {profileData.careerObjective}
            </p>
            <div className="flex items-center gap-2">
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 transition-colors"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 mb-12">
          <div className="px-5 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-slate-400">
                Meherina_Mukta_Resume.pdf
              </span>
            </div>
            <a
              href={profileData.resumeDownloadUrl}
              download="Meherina_Mukta_Resume.pdf"
              className="text-xs text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>

          <object
            data={profileData.resumeDownloadUrl}
            type="application/pdf"
            className="w-full h-[750px] sm:h-[950px] bg-slate-950"
          >
            {/* Fallback for browsers without PDF plugins */}
            <div className="p-8 text-center flex flex-col items-center justify-center h-[400px] space-y-4">
              <FileText className="w-12 h-12 text-cyan-400" />
              <h3 className="text-lg font-bold text-white">Preview Not Available In This Browser</h3>
              <p className="text-sm text-slate-400 max-w-md">
                Your browser doesn&apos;t support inline PDF preview. You can download the file or open it on Google Drive.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={profileData.resumeDownloadUrl}
                  download="Meherina_Mukta_Resume.pdf"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400"
                >
                  Download PDF
                </a>
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900 border border-slate-700"
                >
                  Open in Google Drive
                </a>
              </div>
            </div>
          </object>
        </div>

        {/* Structured Resume Content Summary */}
        <div className="space-y-6">
          {/* Featured Projects on Resume */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm">
              <FolderGit2 className="w-4 h-4" />
              <span>Featured Projects</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectsData.slice(0, 4).map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {project.title} – <span className="text-cyan-300 font-medium">{project.tagline}</span>
                      </h3>
                      <p className="text-[11px] font-mono text-slate-400 mt-0.5">{project.date}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    <strong className="text-slate-200">Tech:</strong> {project.technologies.join(", ")}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live Website</span>
                    </a>
                    {project.clientRepo && (
                      <a
                        href={project.clientRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-white inline-flex items-center gap-1"
                      >
                        <GithubIcon className="w-3 h-3" />
                        <span>GitHub</span>
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-teal-400 hover:text-teal-300 ml-auto"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Technical Skills Card */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm">
                <Code2 className="w-4 h-4" />
                <span>Technical Skills</span>
              </div>
              <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                <p><strong className="text-white">Languages:</strong> JavaScript (ES6+), TypeScript, C, Java</p>
                <p><strong className="text-white">Frontend:</strong> HTML, CSS, React.js, Next.js, Tailwind CSS, Framer Motion</p>
                <p><strong className="text-white">Backend &amp; Database:</strong> Node.js, Express.js, MongoDB</p>
                <p><strong className="text-white">Tools &amp; Integrations:</strong> Git, GitHub, VS Code, Better Auth, JWT, Stripe</p>
              </div>
            </div>

            {/* Education & Languages Card */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <p className="text-sm font-bold text-white">
                  B.Sc. in Computer Science and Engineering
                </p>
                <p className="text-xs text-slate-400">
                  Green University of Bangladesh | 2025 – Present
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 space-y-2">
                <div className="flex items-center gap-2 text-teal-400 font-semibold text-sm">
                  <Languages className="w-4 h-4" />
                  <span>Languages</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Bangla (Native) | English (Professional Working Proficiency)
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
