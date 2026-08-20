import EducationAwards from '@/components/education-awards';
import GetInTouch from '@/components/get-in-touch';
import Introduction from '@/components/introduction';
import ProofOfWork from '@/components/proof-of-work';
import Skills from '@/components/skills';
import WorkExperience from '@/components/work-experience';

export default function Home() {
  return (
    <main className="flex flex-col gap-y-10 justify-center items-start mx-auto w-full">
      {/* Introduction Section */}
      <Introduction />

      {/* Experience Section */}
      <WorkExperience />

      {/* Projects / Proof of work Section */}
      <ProofOfWork />

      {/* Technical Skills Section */}
      <Skills />

      {/* Education & Awards Section */}
      <EducationAwards />

      {/* Footer / Contact Section */}
      <hr className="border-zinc-200 dark:border-zinc-800 border w-full my-2" />
      <GetInTouch />
    </main>
  );
}
