"use client";

import { motion } from "framer-motion";
import { FiCode, FiServer, FiZap, FiArrowUpRight } from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const services = [
  {
    number: "01",
    title: "Web Application Development",
    description:
      "Building modern, responsive, and user-friendly web applications with a focus on performance and usability.",
    icon: FiCode,
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend & API Development",
    description:
      "Developing reliable backend systems, REST APIs, and database solutions to power modern web applications.",
    icon: FiServer,
    technologies: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
  {
    number: "03",
    title: "AI & Workflow Automation",
    description:
      "Creating practical automation workflows and exploring AI-powered solutions to simplify repetitive tasks.",
    icon: FiZap,
    technologies: ["AI Agents", "n8n", "Zapier", "LangChain"],
  },
];

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;

  return (
    <div className="group flex h-full min-h-[350px] flex-col rounded-2xl border border-black/10 bg-white p-6 transition-shadow duration-300 hover:shadow-xl sm:p-7 lg:min-h-[390px]">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
          <Icon />
        </div>

        <span className="text-sm font-semibold text-black/30">
          {service.number}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-semibold leading-7 text-black">
        {service.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-6 text-black/65">
        {service.description}
      </p>

      <div className="mt-5 border-t border-black/10 pt-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-black/45">
          Technologies
        </p>

        <div className="flex flex-wrap gap-2">
          {service.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md bg-[#e6e8e5] px-2.5 py-1.5 text-xs font-medium text-black/70"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
        <span className="text-sm font-semibold text-black transition-colors group-hover:text-primary">
          Explore Service
        </span>

        <FiArrowUpRight className="text-lg text-black/50 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="flex w-full flex-col justify-center bg-[#e6e8e5] py-14 sm:py-16 lg:min-h-[100svh] lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        {/* Section Heading */}
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
            What I Offer
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-[42px]">
            Services & <span className="text-primary">Solutions</span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-black/65 sm:text-base">
            I focus on building useful digital solutions through web development
            and intelligent automation.
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={14}
            slidesPerView={1.08}
            centeredSlides
            pagination={{ clickable: true }}
            breakpoints={{
              480: {
                slidesPerView: 1.4,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 1.8,
                spaceBetween: 18,
              },
            }}
            className="about-swiper !pb-10"
          >
            {services.map((service) => (
              <SwiperSlide key={service.number} className="h-auto">
                <ServiceCard service={service} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="hidden grid-cols-3 gap-5 lg:grid lg:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
