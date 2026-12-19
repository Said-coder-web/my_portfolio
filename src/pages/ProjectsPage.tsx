import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faUpRightFromSquare} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../hooks/useLanguage";

import techSphere from "../assets/bg_techSphere.jpeg"
import weather from "../assets/bg_weather.jpeg";
import translate from "../assets/bg_translate.jpeg";
import idAddress from "../assets/bg_ipAddress.jpeg";
import flags from "../assets/bg_flagsOfTheWorld.jpeg";
import bookmark from "../assets/bg_bookmark.jpeg";
import ageCalculator from "../assets/bg_ageCalculator.jpeg";


function ProjectsPage() {
  const {languageMood} = useLanguage()
  const projects = [
    {
      id: 1,
      title: "E-Commerce TechSphere",
      skills: ["React.js", "tailwind", "Redux Toolkit"],
      image: techSphere,
      live: "https://said-coder-web.github.io/TechSphere-product/",
      code: "https://github.com/Said-coder-web/TechSphere-product.git",
    },
    {
      id: 2,
      title: "Translated Website",
      skills: ["React.js", "TypeScript", "React Redux", "Tailwind"],
      image: translate,
      live: "https://translate-app-flame.vercel.app/",
      code: "https://github.com/Said-coder-web/translate-app",
    },
    {
      id: 3,
      title: "IP Address Tracker",
      skills: ["Vue.js", "Tailwind", "SASS/SCSS"],
      image: idAddress,
      live: "https://ip-address-tracker-34654.vercel.app/#/",
      code: "https://github.com/Said-coder-web/IP-Address-Tracker",
    },
    {
      id: 4,
      title: "Flags Of The World",
      skills: ["Vue.js", "Tailwind", "SASS/SCSS"],
      image: flags,
      live: "https://rest-countries-api-lime-two.vercel.app/",
      code: "https://github.com/Said-coder-web/REST-Countries-API",
    },
    {
      id: 5,
      title: "Bookmark Page",
      skills: ["Vue.js", "Tailwind", "SASS/SCSS"],
      image: bookmark,
      live: "https://bookmark-page-sepia.vercel.app/",
      code: "https://github.com/Said-coder-web/Bookmark-landing-page",
    },
    {
      id: 6,
      title: "Age Calculator",
      skills: ["HTML", "CSS", "JavaScript"],
      image: ageCalculator,
      live: "https://said-coder-web.github.io/Age-calculator-app/",
      code: "https://github.com/Said-coder-web/Age-calculator-app",
    },
    {
      id: 7,
      title: "Weather Website",
      skills: ["HTML", "CSS", "JavaScript", "SASS/SCSS"],
      image: weather,
      live: "https://said-coder-web.github.io/weather/",
      code: "https://github.com/Said-coder-web/weather",
    },
  ];

  return (
    <section className="projects-page p-5">
      <div className="content  grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5 ">
        {projects.map((project) => (
          <article key={project.id} className="bg-(--bg-900) rounded-2xl transition-background transition-text duration-300 ">
            <img
              src={project.image}
              alt={`image ${project.title}`}
              height="100"
              width="100%"
              className="rounded-2xl"
            />

            <div className="info text-(--text) py-2.5 px-5 flex flex-col gap-2.5">
              <h4
                data-language-mood={languageMood}
                className="text-2xl font-semibold data-[language-mood=ar]:text-end"
              >{project.title}</h4>

              <div
                data-language-mood={languageMood}
                className="skills flex items-center gap-1.25 data-[language-mood=ar]:justify-end">
                {project.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="bg-(--bg-600)/30 py-1.25 px-2.5 content-center rounded-full text-[12px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="actions flex items-center gap-2.5 text-sm">
                <a
                  href={project.live}
                  target="_blank"
                  className="px-2.5 py-1.25 bg-(--bg-600)/50 flex items-center justify-center gap-2.5 rounded-full border-2 border-(--bg-600) flex-1 transition duration-300 hover:bg-(--bg-600)"
                >
                  <span>{languageMood === "ar" ? "زباره الموقع" : "Live Site"}</span>
                  <FontAwesomeIcon icon={faUpRightFromSquare} />
                </a>

                <a
                  href={project.code}
                  target="_blank"
                  className="px-2.5 py-1.25 bg-(--bg-600)/50 flex items-center gap-2.5 rounded-full border-2 border-(--bg-600) transition duration-300 hover:bg-(--bg-600)"
                >
                  <span>{languageMood === "ar" ? "شاهد الكود" : "View Code"}</span>
                  <FontAwesomeIcon icon={faUpRightFromSquare} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
