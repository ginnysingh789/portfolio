import { Briefcase } from 'lucide-react';
import { experiences } from '@/data';

function WorkExperience() {
  return (
    <div className="flex flex-col gap-y-4 text-black dark:text-white w-full">
      <h2 className="font-bold text-2xl md:text-4xl tracking-tight">
        Work Experience
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-2">
        All my professional experiences as a software engineer
      </p>
      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <div key={index} className="flex items-start space-x-3">
            <Briefcase className="w-5 h-5 mt-1 text-gray-400 shrink-0" />
            <div>
              <p className="font-semibold text-base">{exp.company}</p>
              <p className="text-gray-400 text-sm">{exp.position}</p>
              <p className="text-xs text-gray-500">
                {exp.startDate} - {exp.endDate}
              </p>
              <ul className="list-disc list-outside ml-4 mt-2 space-y-1.5 text-sm text-zinc-600 dark:text-gray-400">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkExperience;
