import {
  faCss3,
  faGitAlt,
  faGithub,
  faHtml5,
  faJs,
  faReact,
  faSass,
  faTailwindCss,
  faTypescript,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {SiRedux} from "react-icons/si";
import {useLanguage} from "../hooks/useLanguage";

// Types
type Skills = {
  id: number;
  title: string;
  icon: IconDefinition;
  color: string;
};

function SkillsPage() {
  const {languageMood} = useLanguage();
  const skills: Skills[] = [
    {id: 1, title: "HTML 5", icon: faHtml5, color: "#E34F26"},
    {id: 2, title: "CSS 3", icon: faCss3, color: "#1572B6"},
    {id: 3, title: "Tailwind", icon: faTailwindCss, color: "#06B6D4"},
    {id: 4, title: "Javascript", icon: faJs, color: "#F7DF1E"},
    {id: 5, title: "Typescript", icon: faTypescript, color: "#3178C6"},
    {id: 6, title: "SASS/SCSS", icon: faSass, color: "#CC6699"},
    {id: 7, title: "React", icon: faReact, color: "#61DAFB"},
    {id: 8, title: "Git", icon: faGitAlt, color: "#F05032"},
    {id: 9, title: "Github", icon: faGithub, color: "#E6EDF3"},
  ];

  return (
    <section className="skill-page p-5">
      <div className="title mb-5 text-(--text)">
        <h2 className="text-3xl font-semibold mb-2.5">
          {languageMood === "ar" ? "المهارات" : "Skills"}
        </h2>
        <p className="opacity-90">
          {languageMood === "ar"
            ? "التقنيات والأدوات والمكتبات التي استخدمتها لبناء تجارب ويب سلسة"
            : "Technologies, tools and librares i used to build seamless web experiences"}
        </p>
      </div>

      <ul className=" text-white grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-2.5">
        {skills.map((skill: Skills) => (
          <li
            key={skill.id}
            style={{"--skill-color": skill.color} as React.CSSProperties}
            className="p-5 flex flex-col items-center justify-center gap-2.5 rounded-2xl bg-(--skill-color)/10 border-b-2 border-b-(--skill-color) relative transition duration-300 before:content-[''] before:absolute before:left-1/2 before:top-0 before:-translate-1/2 before:w-15 before:h-15 before:rounded-full before:bg-(--skill-color) before:blur-[20px] before:transition-all before:duration-300 hover:before:w-full hover:-translate-y-1.25 overflow-hidden">
            <FontAwesomeIcon
              icon={skill.icon}
              color={skill.color}
              className="text-7xl"
            />
            <h4 className="text-(--text)">{skill.title}</h4>
          </li>
        ))}

        <li className="p-5 flex flex-col items-center justify-center gap-2.5 rounded-2xl bg-[#764abc]/10 border-b-2 border-b-[#764abc] relative transition duration-300 before:content-[''] before:absolute before:left-1/2 before:top-0 before:-translate-1/2 before:w-15 before:h-15 before:rounded-full before:bg-[#764abc] before:blur-[20px] before:transition-all before:duration-300 hover:before:w-full hover:-translate-y-1.25 overflow-hidden">
          <SiRedux color="#764ABC" className="text-7xl" />
          <h4 className="text-(--text)">Redux Toolkit</h4>
        </li>
      </ul>
    </section>
  );
}

export default SkillsPage;
