import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-subtle sm:flex-row">
        <p>
          © 2026 <span className="text-foreground">{profile.name}</span>. Built with
          Next.js & Tailwind CSS.
        </p>
        <p className="flex items-center gap-1">
          Designed & developed with <span className="text-accent">♥</span>
        </p>
      </div>
    </footer>
  );
}
