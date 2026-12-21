"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import heroImage from "../../assets/img/hero.png";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[100svh] w-full overflow-hidden bg-background md:h-[100svh]"
    >
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[1440px] grid-cols-1 items-center gap-4 px-5 pb-3 pt-24 sm:gap-5 sm:px-8 sm:pb-5 md:h-full md:min-h-0 md:grid-cols-2 md:gap-8 md:px-12 md:pb-8 md:pt-24 lg:gap-12 lg:px-16 xl:px-20">
        {/* Left Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="flex flex-col items-center justify-center text-center md:items-start md:text-left"
        >
          <motion.p
            variants={fadeUp}
            className="mb-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-primary sm:text-xs md:mb-4 md:text-sm"
          >
            Web Application Developer | AI Automation
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-[32px] font-bold leading-[1.15] tracking-tight text-black sm:text-4xl md:text-5xl lg:text-[58px] xl:text-[64px]"
          >
            Building digital
            <span className="block text-primary">experiences</span>
            that matter.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-[320px] text-xs leading-6 text-black/65 sm:max-w-md sm:text-sm sm:leading-7 md:mt-5 md:max-w-lg md:text-base lg:text-[17px]"
          >
            I build modern web applications and explore AI-powered automation to
            create practical digital solutions.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center justify-center gap-3 md:mt-7 md:justify-start"
          >
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-green-800 sm:px-5 sm:py-3 sm:text-sm"
              >
                Explore Projects
                <FiArrowUpRight />
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#contact"
                className="rounded-md border border-black/20 px-4 py-2.5 text-xs font-semibold text-black transition-colors hover:border-primary hover:text-primary sm:px-5 sm:py-3 sm:text-sm"
              >
                Contact Me
              </Link>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={fadeUp}
            className="mt-5 flex items-center justify-center gap-6 md:mt-7 md:justify-start"
          >
            <motion.a
              href="https://github.com/shantokarmoker8"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="text-lg text-black/60 transition-colors hover:text-primary sm:text-xl"
            >
              <FiGithub />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/shantokarmoker8/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="text-lg text-black/60 transition-colors hover:text-primary sm:text-xl"
            >
              <FiLinkedin />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="flex w-full items-center justify-center md:h-full md:justify-end"
        >
          <div className="relative aspect-square w-[210px] max-w-full overflow-hidden rounded-xl sm:w-[260px] md:w-full md:max-w-[min(100%,520px)] md:max-h-[calc(100svh-8rem)] md:rounded-2xl">
            <Image
              src={heroImage}
              alt="Shanto Karmoker"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 50vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
