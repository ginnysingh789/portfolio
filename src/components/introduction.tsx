import Image from 'next/image';
import React from 'react';
import { personalInfo } from '@/data';

function Introduction() {
  return (
    <div className="flex justify-between items-center w-full">
      <div>
        <h1 className="font-bold text-3xl md:text-5xl tracking-tight mb-2 text-black dark:text-white">
          {personalInfo.name}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-md">
          {personalInfo.tagline}
        </p>
      </div>
      <div className="flex-shrink-0">
        <Image
          src={personalInfo.avatarUrl}
          alt={personalInfo.name}
          height={140}
          width={140}
          unoptimized
          className="object-cover rounded-full border-4 dark:border-zinc-800 border-zinc-900 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32"
        />
      </div>
    </div>
  );
}

export default Introduction;
