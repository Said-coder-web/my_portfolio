import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faGithub,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";
import {faAt, faEnvelope} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";

// Types
type Network = {
  id: number;
  title: string;
  icon: IconDefinition;
  link: string;
};

function Social() {
  const {languageMood} = useLanguage()
  const subject= encodeURIComponent("استفسار")
  const body= encodeURIComponent("مرحبا عايز اسألك عن ...")
  // const linkGmail = `mailto:sydm57866@gmail.com?subject=${subject}&body=${body}`
  const linkGmail = `https://mail.google.com/mail/?view=cm&to=sydm57866@gmail.com&su=${subject}&body=${body}`

  const network: Network[] = [
    {
      id: 1,
      title: "Gethub",
      icon: faGithub,
      link: "https://github.com/Said-coder-web",
    },
    {id: 2, title: "Gmail", icon: faAt, link: linkGmail},
    {id: 3, title: "Facebook", icon: faFacebookF, link: "https://www.facebook.com/muhamed.said.383699/"},
  ];

  return (
    <div className="social flex flex-wrap items-center justify-center gap-5 relative z-20">
      {network.map((item) => (
        <a
          href={item.link}
          key={item.id}
          target="_blank"
          title={item.title}
          className="w-12.5 h-12.5 relative text-center content-center border text-(--text) border-(--text) border-dashed transition-all duration-300 hover:bg-(--text) hover:text-(--bg-900)">
          <FontAwesomeIcon icon={item.icon} size="xl" />

          <span className="absolute -top-0.75 -left-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
          <span className="absolute -bottom-0.75 -left-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
          <span className="absolute -top-0.75 -right-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
          <span className="absolute -bottom-0.75 -right-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
        </a>
      ))}

      <Link to="/contact" className="relative flex-[100%] flex items-center justify-center gap-2.5 p-2.5 text-(--text) cursor-pointer border border-(--text) border-dashed transition-all duration-300 hover:bg-(--text) hover:text-(--bg-900)">
        <FontAwesomeIcon icon={faEnvelope} />
        <span className="text">{languageMood === "ar" ? "للتواصل" : "Contact Me"}</span>

        <span className="absolute -top-0.75 -left-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
        <span className="absolute -bottom-0.75 -left-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
        <span className="absolute -top-0.75 -right-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
        <span className="absolute -bottom-0.75 -right-0.75 w-1.25 h-1.25 transition-background duration-500 bg-(--text)"></span>
      </Link>
    </div>
  );
}

export default Social;