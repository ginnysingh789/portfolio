import { projects } from '@/data';
import GithubLogoIcon from './icons/github-logo-icon';
import GithubCalender from './github-calender';
import { ExternalLink, Trophy, Briefcase, Sparkles } from 'lucide-react';

function ProofOfWork() {
  return (
    <div className="flex flex-col gap-y-4 text-black dark:text-white w-full">
      <h2 className="font-bold text-2xl md:text-4xl tracking-tight">
        Proof of Work
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-2">
        Some of the work I have done so far in public & client projects
      </p>

      {/* GitHub Calendar Heatmap */}
      <GithubCalender />

      {/* Projects List */}
      <div className="flex flex-col w-full mt-3 space-y-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="dark:border-zinc-800 border-2 border-zinc-200 dark:border-zinc-800 rounded-lg p-4 bg-transparent hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col gap-y-2.5"
          >
            {/* Header: Name + Badges + Links */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 group"
                  >
                    <span className="text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white text-lg transition-colors">
                      <GithubLogoIcon />
                    </span>
                    <span className="font-bold text-base md:text-lg group-hover:text-black dark:group-hover:text-white group-hover:underline transition-colors">
                      {project.name}
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-500 text-lg">
                      <Sparkles className="w-4 h-4 text-zinc-500" />
                    </span>
                    <span className="font-bold text-base md:text-lg text-black dark:text-white">
                      {project.name}
                    </span>
                  </div>
                )}

                {project.badge && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full border ${
                      project.badge.toLowerCase().includes('freelance')
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                    }`}
                  >
                    {project.badge.toLowerCase().includes('freelance') ? (
                      <Briefcase className="w-3 h-3" />
                    ) : (
                      <Trophy className="w-3 h-3" />
                    )}
                    {project.badge}
                  </span>
                )}
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded border border-blue-200 dark:border-blue-800/60 transition-colors"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* Bullet Descriptions */}
            <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.description.map((desc, dIdx) => (
                <li key={dIdx}>{desc}</li>
              ))}
            </ul>

            {/* Tech Stack Pills */}
            {project.tech && project.tech.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-1 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
                {project.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProofOfWork;
