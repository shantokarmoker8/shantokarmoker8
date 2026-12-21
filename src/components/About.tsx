"use client";

import { motion } from "framer-motion";
import { FiCode, FiServer, FiZap, FiTrendingUp } from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const aboutItems = [
  {
    title: "Web Application Development",
    description: "Functional, user-friendly interfaces for the modern web.",
    icon: FiCode,
  },
  {
    title: "Backend & API Development",
    description: "Server-side logic and REST APIs that connect everything.",
    icon: FiServer,
  },
  {
    title: "AI & Workflow Automation",
    description: "Exploring LangChain, n8n and Zapier to automate tasks.",
    icon: FiZap,
  },
  {
    title: "Continuous Learning & Problem Solving",
    description: "Experimenting and improving through real-world projects.",
    icon: FiTrendingUp,
  },
];

export default function About() {
  return (
    <section id="about" className="w-full bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 md:px-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-16 xl:px-20">
        {/* About Content */}
        <div>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm lg:text-left">
            About Me
          </p>

          <h2 className="mt-3 text-center text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl lg:text-left lg:text-[46px]">
            Turning Ideas Into{" "}
            <span className="text-primary">Digital Solutions</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-justify text-sm leading-7 text-black/70 sm:text-base sm:leading-8 lg:mx-0 lg:text-left">
            I&apos;m a developer passionate about building modern web
            applications and intelligent automation solutions. I enjoy working
            with frontend and backend technologies to create functional,
            user-friendly digital experiences.
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-justify text-sm leading-7 text-black/70 sm:text-base sm:leading-8 lg:mx-0 lg:text-left">
            Alongside web development, I&apos;m exploring AI-powered
            applications and workflow automation using tools like LangChain,
            n8n, and Zapier. I believe in continuous learning, experimenting
            with new technologies, and improving my problem-solving skills
            through real-world projects.
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="w-full min-w-0 lg:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={14}
            slidesPerView={1.15}
            centeredSlides
            pagination={{ clickable: true }}
            breakpoints={{
              480: {
                slidesPerView: 1.5,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
            }}
            className="about-swiper !pb-10"
          >
            {aboutItems.map((item) => {
              const Icon = item.icon;

              return (
                <SwiperSlide key={item.title} className="h-auto">
                  <div className="h-full min-h-[190px] rounded-2xl border border-black/10 bg-[#e6e8e5] p-5 text-left">
                    <Icon className="text-2xl text-primary" />

                    <h3 className="mt-4 text-left text-base font-semibold leading-6 text-black">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-left text-sm leading-6 text-black/65">
                      {item.description}
                    </p>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* Desktop Cards */}
        <div className="hidden grid-cols-2 gap-5 lg:grid">
          {aboutItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-black/10 bg-[#e6e8e5] p-6 text-left transition-shadow duration-300 hover:shadow-lg"
              >
                <Icon className="text-2xl text-primary" />

                <h3 className="mt-4 text-left text-base font-semibold leading-6 text-black">
                  {item.title}
                </h3>

                <p className="mt-2 text-left text-sm leading-6 text-black/65">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
