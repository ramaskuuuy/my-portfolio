"use client";
import { FaReact, FaDocker, FaLaravel, FaPython, FaGit, FaGithub, FaLinux, FaDatabase } from "react-icons/fa";
import { SiJavascript, SiTypescript, SiNextdotjs, SiTailwindcss, SiPostgresql, SiMysql, SiKubernetes, SiNginx, SiAnsible, SiTensorflow, SiOpencv, SiScikitlearn } from "react-icons/si";

const skillsCategories = [
  {
    category: "DevOps",
    skills: [
      { name: "Docker", icon: <FaDocker /> },
      { name: "Kubernetes", icon: <SiKubernetes /> },
      { name: "Linux", icon: <FaLinux /> },
      { name: "Git", icon: <FaGit /> },
      { name: "Nginx", icon: <SiNginx /> },
      { name: "Ansible", icon: <SiAnsible /> },
    ],
  },
  {
    category: "Web Development",
    skills: [
      { name: "React", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Laravel", icon: <FaLaravel /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
    ],
  },
  {
    category: "AI Enthusiast",
    skills: [
      { name: "Python", icon: <FaPython /> },
      { name: "TensorFlow", icon: <SiTensorflow /> },
      { name: "OpenCV", icon: <SiOpencv /> },
      { name: "Scikit-learn", icon: <SiScikitlearn /> },
      { name: "Database", icon: <FaDatabase /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Label */}
        <p className="text-orange-500 font-semibold uppercase tracking-wide text-sm mb-2">
          Keahlian
        </p>
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          Skills & Tools
        </h2>

        {/* Grid Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsCategories.map((cat) => (
            <div
              key={cat.category}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:border-orange-500 transition-colors duration-200"
            >
              {/* Header Category */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {cat.category}
                </h3>
              </div>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 text-sm px-3 py-2 rounded-full hover:border-orange-400 hover:text-orange-500 transition-colors duration-200"
                  >
                    <span className="text-base">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}