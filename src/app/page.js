'use client'

import InfiniteCrousel from "@/component/InfiniteCrousel";
import { projects } from "@/data/projects";
 

export default function Home() {
 

  return (
    <main className="  h-[300vh]  bg-white w-full">
    <InfiniteCrousel projects={projects} />
    </main>
  );
}
