"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiSend,
} from "react-icons/fi";

export default function Contact() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink = `mailto:shantokarmoker8@gmail.com?subject=${encodeURIComponent(
      String(subject)
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="bg-white px-5 py-16 sm:px-8 lg:px-16 lg:py-24"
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
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold text-black sm:text-4xl">
            Let's Work <span className="text-[#147744]">Together</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Have a project in mind or looking for a developer? Feel free to
            reach out. I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-semibold text-black">
                Let's talk about your project
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-600">
                I'm open to discussing web development projects, AI
                automation solutions, and new opportunities.
              </p>

              <div className="mt-9 space-y-7">
                <a
                  href="mailto:shantokarmoker8@gmail.com"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#e6e8e5] text-xl text-[#147744] transition-colors group-hover:bg-[#147744] group-hover:text-white">
                    <FiMail />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Email Me</p>
                    <p className="mt-1 break-all text-sm font-semibold text-gray-900 transition-colors group-hover:text-[#147744]">
                      shantokarmoker8@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#e6e8e5] text-xl text-[#147744]">
                    <FiMapPin />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="mt-1 text-sm font-semibold text-gray-900">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="mb-4 text-sm font-semibold text-gray-900">
                Find me on
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/shantokarmoker8"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-xl text-gray-700 transition-all hover:border-[#147744] hover:bg-[#147744] hover:text-white"
                >
                  <FiGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/shantokarmoker8/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-xl text-gray-700 transition-all hover:border-[#147744] hover:bg-[#147744] hover:text-white"
                >
                  <FiLinkedin />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-gray-200 bg-[#e6e8e5]/40 p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-800"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#147744]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-800"
                >
                  Your Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#147744]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is this about?"
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#147744]"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
                className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#147744]"
              />
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#147744] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#105e36] sm:w-auto"
            >
              Send Message
              <FiSend />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}