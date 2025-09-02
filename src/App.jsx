import React from "react";
import { Mail, Download, ExternalLink } from "lucide-react";

export default function App() {
  const projects = [
    {
      title: "Balanced Diet",
      date: "June 2024",
      desc: "Interactive balanced diet planner with personalized suggestions.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/mbharat7777/balance-diet",
    },
    {
      title: "Calculator Chess",
      date: "August 2024",
      desc: "Practice project using HTML and CSS.",
      tech: ["Bootstrap", "HTML", "CSS"],
      link: "https://github.com/mbharat7777/EAD-LAB",
    },
  ];

  const skills = [
    "HTML", "CSS", "JavaScript", "Bootstrap", "React", "Python", "Java", "DSA", "SQL (basic)", "VS Code", "GitHub"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-black text-white font-[Poppins]">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Bharat Kumar</h1>
          <p className="text-sm text-purple-300">Passionate Web Developer & Problem Solver</p>
        </div>
        <nav className="hidden md:flex items-center space-x-4 text-sm">
          <a href="#projects" className="hover:text-purple-400">Projects</a>
          <a href="#skills" className="hover:text-purple-400">Skills</a>
          <a href="#contact" className="hover:text-purple-400">Contact</a>
          
        </nav>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 pb-16">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h2 className="text-4xl md:text-5xl font-extrabold">
              Hi, I’m <span className="text-purple-400">Bharat Kumar</span> — I create responsive, modern web apps.
            </h2>
            <p className="mt-4 text-gray-300">
              Frontend-focused developer with problem-solving skills and growing backend knowledge to become a full-stack engineer.
            </p>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-16">
          <h3 className="text-2xl font-bold border-b border-purple-600 pb-2">Projects</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="p-5 rounded-xl bg-black/40 border border-purple-700 hover:scale-[1.02] transition">
                <h4 className="font-semibold text-lg">{p.title}</h4>
                <div className="text-xs text-purple-300">{p.date}</div>
                <p className="mt-3 text-gray-300 text-sm">{p.desc}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2 py-1 rounded bg-purple-600/30 border border-purple-500">{t}</span>
                  ))}
                </div>
                <a href={p.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm border border-purple-500 px-3 py-1 rounded-lg">
                  <ExternalLink size={14} /> View
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-16">
          <h3 className="text-2xl font-bold border-b border-purple-600 pb-2">Skills</h3>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {skills.map(s => (
              <div key={s} className="text-sm bg-black/40 px-3 py-2 rounded-md border border-purple-600">{s}</div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16">
          <h3 className="text-2xl font-bold border-b border-purple-600 pb-2">Contact Me</h3>
          <p className="mt-4 text-gray-300 text-sm">Feel free to reach out via email for opportunities or collaboration:</p>
          <a href="mailto:m.bharat7777@gmail.com" className="mt-4 inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-purple-500 text-black font-semibold">
            <Mail size={16} /> Send Email
          </a>
        </section>
      </main>
    </div>
  );
}

