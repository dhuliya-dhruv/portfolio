import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";
import { Mail, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading eyebrow="Let's connect" title="Get In Touch" />

      <Reveal>
        <div className="glass glow-border rounded-3xl p-10 text-center">
          <p className="mx-auto max-w-xl text-base text-muted sm:text-lg">
            Have a project in mind or just want to say hi? I&apos;m always open to
            discussing new opportunities and ideas.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-3 px-8 py-3.5 text-sm font-semibold text-[color:var(--on-accent)] transition-transform hover:scale-105"
          >
            <Mail size={18} /> {profile.email}
          </a>

          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-subtle">
            <MapPin size={15} className="text-accent" /> {profile.location}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ContactLink href={profile.socials.linkedin} icon={<LinkedinIcon size={18} />}>
              LinkedIn
            </ContactLink>
            <ContactLink href={profile.socials.github} icon={<GithubIcon size={18} />}>
              GitHub
            </ContactLink>
            <ContactLink href={profile.resume} icon={<Download size={18} />} download>
              Resume
            </ContactLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ContactLink({
  href,
  icon,
  children,
  download,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      download={download}
      target={download ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
    >
      {icon} {children}
    </a>
  );
}
