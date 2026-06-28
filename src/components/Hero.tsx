"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, MapPin, ArrowDown, Download, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Typewriter from "./Typewriter";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-6 pt-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        {/* Left: text */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Available for opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl"
          >
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-xl font-medium text-muted sm:text-2xl"
          >
            <Typewriter
              words={[
                "Full-Stack Software Developer",
                "React.js & Next.js Expert",
                "Node.js & Nest.js Engineer",
                "API & Backend Architect",
              ]}
              className="gradient-text font-semibold"
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 max-w-xl text-base text-subtle sm:text-lg"
          >
            {profile.tagline} {profile.experienceYears} years turning ideas into
            production-ready products with React, Next.js & Node.js.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-4 flex items-center gap-2 text-sm text-subtle"
          >
            <MapPin size={16} className="text-accent" /> {profile.location}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-accent to-accent-3 px-6 py-3 text-sm font-semibold text-[color:var(--on-accent)] transition-transform hover:scale-105"
            >
              View My Work
            </a>
            <a
              href={profile.resume}
              download
              className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Download size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 flex items-center gap-4"
          >
            <SocialIcon href={profile.socials.github} label="GitHub">
              <GithubIcon size={20} />
            </SocialIcon>
            <SocialIcon href={profile.socials.linkedin} label="LinkedIn">
              <LinkedinIcon size={20} />
            </SocialIcon>
            <SocialIcon href={`mailto:${profile.email}`} label="Email">
              <Mail size={20} />
            </SocialIcon>
          </motion.div>
        </div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mx-auto w-64 sm:w-80"
        >
          {/* soft glow */}
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-accent/30 via-accent-2/20 to-accent-3/30 blur-3xl" />

          {/* decorative dotted ring */}
          <div className="animate-spin-slow absolute -inset-3 rounded-[2.2rem] border border-dashed border-line" />

          {/* photo frame */}
          <motion.div
            whileHover={{ rotate: 0, scale: 1.02 }}
            initial={{ rotate: -3 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="glow-border animate-float relative overflow-hidden rounded-[2rem] border border-line shadow-2xl"
          >
            <Image
              src="/profile.jpg"
              alt={profile.name}
              width={500}
              height={500}
              priority
              className="h-full w-full object-cover"
            />
            {/* gradient sheen */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </motion.div>

          {/* floating tech chips */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -left-6 top-10 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-foreground shadow-lg"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://cdn.simpleicons.org/react/61DAFB" alt="" width={16} height={16} />
            React
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -right-5 bottom-12 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-foreground shadow-lg"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://cdn.simpleicons.org/nodedotjs/7CC242" alt="" width={16} height={16} />
            Node.js
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="glass absolute -right-8 top-6 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-foreground shadow-lg"
          >
            <Sparkles size={15} className="text-accent-3" />
            AI
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-accent"
        aria-label="Scroll down"
      >
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}
