import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/16/solid";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "../utils/motion.js";
import { profile } from "../data/index.js";

export default function HeroContent() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6 md:px-20 mt-28 md:mt-40 w-full z-[20]"
    >
      {/* Text side */}
      <div className="w-full flex flex-col gap-4 md:gap-5 justify-center items-center md:items-start text-center md:text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[10px] border border-[#7042f88b] bg-[#030014]/80"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="text-[13px] text-purple-200">{profile.tagline}</h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-2 md:mt-6 text-4xl md:text-6xl font-bold text-white max-w-[600px] w-auto h-auto"
        >
          <span>
            Hi, I&apos;m
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              {" "}{profile.name}
            </span>
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-300 my-3 md:my-5 max-w-[600px]"
        >
          {profile.heroText}
        </motion.p>

        <motion.a
          href="#projects"
          variants={slideInFromLeft(1)}
          className="py-2 px-6 button-primary text-center text-white cursor-pointer rounded-lg"
        >
          View My Projects
        </motion.a>
      </div>

      {/* Photo side */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full flex justify-center items-center"
      >
        <div className="relative">
          <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 blur-md opacity-70" />
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt={`${profile.name} - ${profile.role}`}
            className="relative rounded-full w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover object-top border-4 border-[#030014]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
