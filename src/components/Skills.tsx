"use client";

import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiN8N,
  SiZapier,
  SiLangchain,
} from "react-icons/si";

const skillGroups = [
  {
    category: "Frontend Development",
    number: "01",
    skills: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    category: "Backend Development",
    number: "02",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    category: "Database",
    number: "03",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
  {
    category: "AI & Automation",
    number: "04",
    skills: [
      { name: "n8n", icon: SiN8N },
      { name: "Zapier", icon: SiZapier },
      { name: "LangChain", icon: SiLangchain },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#e6e8e5] px-5 py-16 sm:px-8 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#147744]">
            My Expertise
          </p>

          <h2 className="text-3xl font-bold text-black sm:text-4xl">
            Skills & <span className="text-[#147744]">Technologies</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Technologies and tools I work with to develop web applications
            and build automation solutions.
          </p>
        </motion.div>

        <div className="border-t border-gray-300">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="grid grid-cols-1 gap-6 border-b border-gray-300 py-8 md:grid-cols-[1fr_2fr] md:items-center md:gap-10"
            >
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-[#147744]">
                  {group.number}
                </span>

                <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-x-7 gap-y-6">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2.5"
                    >
                      <Icon className="text-xl text-gray-600 transition-colors duration-300 group-hover:text-[#147744] sm:text-2xl" />

                      <span className="text-sm font-medium text-gray-700 transition-colors duration-300 group-hover:text-[#147744]">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}