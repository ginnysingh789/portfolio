import { education, awards } from '@/data';
import { GraduationCap, Award } from 'lucide-react';

function EducationAwards() {
  return (
    <section className="flex flex-col gap-y-8 text-black dark:text-white w-full">
      {/* Education */}
      <div className="flex flex-col gap-y-4">
        <div>
          <h2 className="font-bold text-2xl md:text-3xl tracking-tight">
            Education
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
            Academic qualifications and background
          </p>
        </div>

        <div className="space-y-4 mt-1">
          {education.map((edu, index) => (
            <div
              key={index}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 md:p-5 bg-zinc-50/50 dark:bg-zinc-900/50"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-zinc-500" />
                  <h3 className="font-semibold text-base md:text-lg">
                    {edu.institution}
                  </h3>
                </div>
                <span className="text-xs text-zinc-500 font-medium">
                  {edu.startDate} – {edu.endDate}
                </span>
              </div>
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {edu.degree} {edu.cgpa && <span className="font-semibold text-zinc-900 dark:text-zinc-100">| CGPA: {edu.cgpa}</span>}
              </p>
              {edu.details && edu.details.length > 0 && (
                <div className="mt-2 text-xs md:text-sm text-zinc-600 dark:text-zinc-400 flex flex-wrap gap-x-3 gap-y-1">
                  {edu.details.map((detail, dIdx) => (
                    <span key={dIdx} className="bg-zinc-200/60 dark:bg-zinc-800 px-2 py-0.5 rounded">
                      {detail}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Awards & Achievements */}
      <div className="flex flex-col gap-y-4">
        <div>
          <h2 className="font-bold text-2xl md:text-3xl tracking-tight">
            Awards & Achievements
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
            Honors and recognitions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
          {awards.map((award, index) => (
            <div
              key={index}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 bg-zinc-50/50 dark:bg-zinc-900/50 flex flex-col justify-between"
            >
              <div className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
                    {award.title}
                  </h3>
                  {award.description && (
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      {award.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EducationAwards;
