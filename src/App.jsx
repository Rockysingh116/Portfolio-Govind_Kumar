import React, { useState, lazy, Suspense } from "react";
import {
  Github,
  Linkedin,
  Menu,
  X,
  ArrowUp,
  FileText,
  Search,
  Home,
  User,
  Wrench,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Newspaper,
  Send,
  Copy,
  Moon,
  Sun,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "framer-motion";

import Hero from "./components/Hero.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import Logo from "./components/Logo.jsx";
import Preloader from "./components/Preloader.jsx";
import Footer from "./components/Footer.jsx";
import SectionFallback from "./components/SectionFallback.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import { ToastProvider, useToast } from "./components/Toast.jsx";

// Below-the-fold sections are code-split so the initial bundle stays lean.
const About = lazy(() => import("./components/About.jsx"));
const Skills = lazy(() => import("./components/Skills.jsx"));
const Projects = lazy(() => import("./components/Projects.jsx"));
const Experience = lazy(() => import("./components/Experience.jsx"));
const Qualifications = lazy(() => import("./components/Qualifications.jsx"));
const Certifications = lazy(() => import("./components/Certifications.jsx"));
const GitHubActivity = lazy(() => import("./components/GitHubActivity.jsx"));
const Articles = lazy(() => import("./components/Articles.jsx"));
const Testimonials = lazy(() => import("./components/Testimonials.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));

import { useTheme } from "./hooks/useTheme.js";
import { useActiveSection } from "./hooks/useActiveSection.js";
import { personal } from "./data/portfolio.js";

// `menuOnly` links are left out of the desktop bar.
const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "qualifications", label: "Education", menuOnly: true },
  { id: "articles", label: "Writing" },
  { id: "github", label: "GitHub", menuOnly: true },
  { id: "contact", label: "Contact" },
];

// Icons used by the command palette, keyed by section id.
const SECTION_ICONS = {
  hero: Home,
  about: User,
  skills: Wrench,
  projects: FolderGit2,
  experience: Briefcase,
  qualifications: GraduationCap,
  github: Github,
  articles: Newspaper,
  contact: Send,
};

function AppInner() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const toast = useToast();

  const activeSection = useActiveSection([
    "hero",
    ...navLinks.map((l) => l.id),
  ]);

  React.useEffect(() => {
    const onScroll = () => {
      // Hidden near the end, where the footer has its own "Back to top".
      const left =
        document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setShowTop(window.scrollY > 500 && left > 300);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Couldn't copy — please copy it manually.");
    }
  };

  // Commands for the ⌘K palette: navigation + quick actions.
  const commands = [
    { id: "top", label: "Go to top", icon: Home, keywords: ["home", "hero"], perform: () => scrollTo("hero") },
    ...navLinks.map((l) => ({
      id: `nav-${l.id}`,
      label: `Go to ${l.label}`,
      icon: SECTION_ICONS[l.id] || Home,
      keywords: [l.id, l.label],
      perform: () => scrollTo(l.id),
    })),
    {
      id: "resume",
      label: "Download resume",
      hint: "PDF",
      icon: FileText,
      keywords: ["cv", "download"],
      perform: () => {
        const link = document.createElement("a");
        link.href = personal.resumeUrl;
        link.download = "GOVIND_KUMAR.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
      },
    },
    {
      id: "copy-email",
      label: "Copy email address",
      icon: Copy,
      keywords: ["contact", "mail"],
      perform: copyEmail,
    },
    {
      id: "theme",
      label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      icon: theme === "dark" ? Sun : Moon,
      keywords: ["theme", "dark", "light", "appearance"],
      perform: () => toggleTheme(),
    },
    {
      id: "github",
      label: "Open GitHub profile",
      icon: Github,
      keywords: ["code", "repos"],
      perform: () => window.open(personal.socials.github, "_blank", "noopener"),
    },
    {
      id: "linkedin",
      label: "Open LinkedIn profile",
      icon: Linkedin,
      keywords: ["social", "connect"],
      perform: () => window.open(personal.socials.linkedin, "_blank", "noopener"),
    },
  ];

  return (
    <div className="grain relative min-h-screen surface">
      <Preloader />

      {/* ⌘K command palette */}
      <CommandPalette commands={commands} />

      {/* Navigation */}
      <nav className="fixed z-50 w-full border-b border-[var(--border)] glass">
        <div className="wrap py-3.5">
          <div className="flex items-center justify-between">
            <button
              onClick={() => scrollTo("hero")}
              aria-label={`${personal.brand} — home`}
            >
              <Logo />
            </button>

            {/* Desktop links */}
            <div className="hidden items-center gap-6 lg:flex">
              {navLinks.filter((l) => !l.menuOnly).map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </button>
              ))}

              {/* ⌘K hint button */}
              <button
                onClick={() =>
                  window.dispatchEvent(
                    new KeyboardEvent("keydown", { key: "k", metaKey: true })
                  )
                }
                aria-label="Open command palette"
                className="flex items-center gap-2 rounded-md border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                title="Command palette (Ctrl/⌘ + K)"
              >
                <Search size={14} /> Search
                <kbd className="rounded border border-[var(--border)] px-1 font-mono text-[10px]">
                  Ctrl K
                </kbd>
              </button>

              <a
                href={personal.resumeUrl}
                download="GOVIND_KUMAR.pdf"
                className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                Resume
              </a>
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() =>
                  window.dispatchEvent(
                    new KeyboardEvent("keydown", { key: "k", metaKey: true })
                  )
                }
                aria-label="Open command palette"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Search size={18} />
              </button>
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle menu"
                className="text-[var(--text)]"
              >
                {menuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] lg:hidden"
            >
              <div className="wrap flex flex-col py-4">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`py-3 text-left text-base font-medium transition-colors ${
                      activeSection === link.id
                        ? "text-[var(--accent)]"
                        : "text-[var(--text)]"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href={personal.resumeUrl}
                  download="GOVIND_KUMAR.pdf"
                  className="btn-primary mt-2 flex items-center justify-center gap-2 px-4 py-3"
                >
                  <FileText size={18} /> Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        {[
          About,
          Projects,
          Skills,
          Experience,
          Qualifications,
          Certifications,
          Articles,
          GitHubActivity,
          Testimonials,
          Contact,
        ].map((Section, i) => (
          <Suspense key={i} fallback={<SectionFallback />}>
            <Section />
          </Suspense>
        ))}
      </main>

      <Footer links={navLinks} onNavigate={scrollTo} />

      {/* Scroll to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="btn-primary fixed bottom-6 right-6 z-50 hidden h-11 w-11 items-center justify-center xl:flex"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    // "user" makes Framer Motion honour the OS reduced-motion setting.
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AppInner />
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
