import {NavLink} from "react-router-dom";
import {
  faFolderOpen,
  faHome,
  faLayerGroup,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import { useLanguage } from "../hooks/useLanguage";
import { translations } from "./translations";

// Types
type Links = {
  id: number;
  title: string;
  path: string;
  icon: IconDefinition;
};

function Nav({active} : {active: boolean}) {
  const {languageMood} = useLanguage()
  const t = translations[languageMood].nav

  const links: Links[] = [
    {id: 1, title: t.home, path: "/", icon: faHome},
    {id: 2, title: t.skills, path: "/skills", icon: faLayerGroup},
    {id: 3, title: t.projects, path: "/projects", icon: faFolderOpen},
  ];

  return (
    <nav
      data-active={active || undefined}
      className="flex items-center gap-1.25 text-(--text) max-sm:absolute max-sm:left-1/2 max-sm:-translate-x-1/2 max-sm:-bottom-[calc(100%+10px)] max-sm:-translate-y-2.5 max-sm:bg-(--bg-900) max-sm:px-2.5 max-sm:h-full max-sm:rounded-full max-sm:justify-center max-sm:shadow-md max-sm:shadow-black/50 max-sm:opacity-0 max-sm:invisible max-sm:transition-translate max-sm:duration-300 max-sm:data-active:opacity-100 max-sm:data-active:visible max-sm:data-active:translate-y-0">
      {links.map(({id, title, path, icon}) => (
        <NavLink
          key={id}
          to={path}
          className={({isActive}) =>
            `flex items-center gap-1.25 text-sm py-2.5 px-5 rounded-full transition duration-300 hover:bg-(--bg-600)/20 ${isActive ? "bg-(--bg-600)/20 shadow-[0_2px_5px_var(--shadow)]" : ""}`
          }>
          {({isActive}) => (
            <>
              <FontAwesomeIcon icon={icon} className={isActive ? "opacity-100" : "opacity-50"}/>
              <span>{title}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

export default Nav;
