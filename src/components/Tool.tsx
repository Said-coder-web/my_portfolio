import {useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {
  faDesktop,
  faLightbulb,
  faMoon,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import {useTheme, type ThemeMood} from "../hooks/useTheme";
import {useLanguage} from "../hooks/useLanguage";
import type {LanguageMood} from "../context/languageContext";

const themeIcons: Record<ThemeMood, IconDefinition> = {
  system: faDesktop,
  light: faLightbulb,
  dark: faMoon,
};

function Tool({active}: {active: boolean}) {
  const [listLanguage, setListLanguage] = useState<boolean>(false);
  const [listTheme, setListTheme] = useState<boolean>(false);
  const [themeMood, setThemeMood] = useTheme();
  const {languageMood, setLanguageMood} = useLanguage();

  const handelTheme = (mood: ThemeMood) => {
    return () => {
      setListTheme(false);
      setListLanguage(false);
      setThemeMood(mood);
    };
  };

  const handelLanguage = (lang: LanguageMood) => {
    return () => {
      setListLanguage(false);
      setListTheme(false);
      setLanguageMood(lang);
    };
  };
  return (
    <div
      data-active={active || undefined}
      data-language-mood={languageMood}
      className="tool text-(--text) text-sm absolute bottom-0 right-0 p-1.25 bg-(--bg-900) transition-background transition-text duration-300 rounded-full flex items-center gap-1.25 max-lg:-bottom-[calc(100%+5px)] max-lg:-translate-y-2.5 max-lg:opacity-0 max-lg:invisible max-lg:data-active:translate-0 max-lg:data-active:opacity-100 max-lg:data-active:visible max-sm:shadow-md max-sm:shadow-black/50 max-sm:data-[language-mood=ar]:left-0 max-sm:data-[language-mood=ar]:right-auto">
      {/**** List Themes ****/}
      <button
        className="current-theme p-2.5 rounded-full transition-bg duration-300 hover:bg-(--bg-600)/20"
        onClick={() => setListTheme(true)}>
        <FontAwesomeIcon icon={themeIcons[themeMood as ThemeMood]} />
      </button>

      <div
        data-list-theme={listTheme || undefined}
        className="themes absolute top-1.25 data-[language-mood=en]:left-1.25 data-[language-mood=ar]:right-1.255 flex-col gap-1.25 bg-inherit rounded-full shadow-[0_0_10px_var(--bg-600)] hidden transition duration-300 data-list-theme:flex">
        <button
          title="PC"
          className="current-theme p-2.5 rounded-full transition-bg duration-300 hover:bg-(--bg-600)/20"
          onClick={handelTheme("system")}>
          <FontAwesomeIcon icon={faDesktop} />
        </button>

        <button
          title="Light"
          className="current-theme p-2.5 rounded-full transition-bg duration-300 hover:bg-(--bg-600)/20"
          onClick={handelTheme("light")}>
          <FontAwesomeIcon icon={faLightbulb} />
        </button>

        <button
          title="Dark"
          className="current-theme p-2.5 rounded-full transition-bg duration-300 hover:bg-(--bg-600)/20"
          onClick={handelTheme("dark")}>
          <FontAwesomeIcon icon={faMoon} />
        </button>
      </div>

      {/**** List Languages ****/}
      <button
        className="curent-language p-2.5 rounded-full transition-bg duration-300 hover:bg-(--bg-600)/20"
        onClick={() => setListLanguage(true)}>
        {languageMood.toUpperCase()}
      </button>

      <div
        data-list-language={listLanguage}
        data-language-mood={languageMood}
        className="languages absolute top-1.25 data-[language-mood=en]:right-1.25 data-[language-mood=ar]:left-1.25 flex-col gap-1.25 bg-inherit rounded-full shadow-[0_0_10px_var(--bg-600)] hidden transition duration-300 data-[list-language=true]:flex">
        <button
          title="English"
          className="current-theme p-2.5 rounded-full transition-bg duration-300 hover:bg-(--bg-600)/20"
          onClick={handelLanguage("en")}>
          EN
        </button>

        <button
          title="Arabeic"
          className="current-theme p-2.5 rounded-full transition-bg duration-300 hover:bg-(--bg-600)/20"
          onClick={handelLanguage("ar")}>
          AR
        </button>
      </div>
    </div>
  );
}

export default Tool;
