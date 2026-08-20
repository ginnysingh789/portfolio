import { skillCategories } from '@/data';
import { Cpu } from 'lucide-react';

function Skills() {
  return (
    <section className="flex flex-col gap-y-4 text-black dark:text-white w-full">
      <div>
        <h2 className="font-bold text-2xl md:text-3xl tracking-tight">
          Technical Skills
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
          Core technical competencies, frameworks, and infrastructure tools
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 bg-zinc-50/50 dark:bg-zinc-900/50 flex flex-col justify-start"
          >
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4 text-zinc-500" />
              <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                {category.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="text-xs px-2 py-1 rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/60 text-zinc-800 dark:text-zinc-200 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
