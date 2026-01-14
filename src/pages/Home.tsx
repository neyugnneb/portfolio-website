import { useState } from "react";
import SkillCard from "../component/SkillCard";
import SocialButton from "../component/SocialButton";
import resume from "../assets/FResume.pdf"

export default function Home() {
  const [highlighted, highlightedLocation] = useState(false);

  // On click, "Columbus, Ohio" will highlight
  const flashLocation = () => {
    highlightedLocation(true);

    setTimeout(() => {
      highlightedLocation(false);
    }, 1000);
  };

  return (
    <div>
      <div className="min-h-[60vh] flex flex-col lg:flex-row items-center justify-center px-4 mb">
        <div className="w-full max-w-[500px] flex flex-col gap-2 leading-tight text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-semibold">Benjamin Nguyen</h1>
          <p className="text-base sm:text-lg lg:text-[20px]">
            I'm a 3rd-year Computer Science and Engineering student, based in
            <span
              className={`transition-colors duration-300 ${
                highlighted ? "text-red-400" : "text-neutral-300"
              }`}>
              {" "}
              Columbus, Ohio
            </span>
            , at The Ohio State University, with an interest in software
            engineering and artificial intelligence.
          </p>
          <div className="flex justify-center items-center">
              <SocialButton name="github" href="https://github.com/neyugnneb"/>
              <SocialButton name="linkedin" href="https://www.linkedin.com/in/neyugnneb"/>
              <a href={resume} target="_blank" className="p-2 text-2xl border-neutral-50 transition duration-150 hover:scale-110 border-solid rounded-xl border-3" rel="noopener noreferrer">Resume</a>
          </div>
        </div>
        <div className="relative">
          <img alt="ohio" src="/ohio.png" className="w-32 sm:w-40 lg:size-[200px] mx-auto"></img>
          <p
            className="hidden lg:block absolute top-23 left-19 cursor-pointer animate-bounce"
            onClick={() => flashLocation()}
          >
            📍
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-2xl sm:text-3xl lg:text-[45px] font-medium text-center">Technical Skills</h1>
        <h1 className="text-xl sm:text-2xl lg:text-[30px] text-center">Languages</h1>
        <div className="flex flex-wrap justify-center">
          <SkillCard color="bg-blue-950" name="C++" />
          <SkillCard color="bg-blue-950" name="C" />
          <SkillCard color="bg-blue-950" name="Java" />
          <SkillCard color="bg-blue-950" name="Python" />
          <SkillCard color="bg-blue-950" name="HTML" />
          <SkillCard color="bg-blue-950" name="CSS" />
          <SkillCard color="bg-blue-950" name="Javascript" />
          <SkillCard color="bg-blue-950" name="Typescript" />
        </div>
        <h1 className="text-xl sm:text-2xl lg:text-[30px] text-center">Frameworks and Libraries</h1>
        <div className="flex flex-wrap justify-center">
          <SkillCard color="bg-indigo-950" name="React" />
          <SkillCard color="bg-indigo-950" name="OpenGL" />
          <SkillCard color="bg-indigo-950" name="PyTorch" />
          <SkillCard color="bg-indigo-950" name="Numpy" />
          <SkillCard color="bg-indigo-950" name="Pandas" />
          <SkillCard color="bg-indigo-950" name="Tailwindcss" />

        </div>
        <h1 className="text-xl sm:text-2xl lg:text-[30px] text-center">Tools and Platforms</h1>
        <div className="flex flex-wrap justify-center">
          <SkillCard color="bg-violet-950" name="Git" />
          <SkillCard color="bg-violet-950" name="GitHub" />
          <SkillCard color="bg-violet-950" name="SQLite" />
          <SkillCard color="bg-violet-950" name="Node.js" />
          <SkillCard color="bg-violet-950" name="Vite" />          
        </div>
      </div>
    </div>
  )
}
