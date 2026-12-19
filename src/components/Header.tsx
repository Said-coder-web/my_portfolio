import {useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBars, faClose, faGear} from "@fortawesome/free-solid-svg-icons";

import Nav from "./Nav";
import Tool from "./Tool";

function Header() {
  const [navActive, setNavActive] = useState<boolean>(false);
  const [settingActive, setSettingActive] = useState<boolean>(false);

  const handelNav = () => {
    setNavActive(!navActive);
    setSettingActive(false)
  };

  const handelSetting = () => {
    setSettingActive(!settingActive);
    setNavActive(false)
  };

  return (
    <header className="py-5 px-2.5 sticky left-0 top-0 z-1000 bg-linear-to-b from-(--bg-600)/40 to-transparent max-sm:p-2.5">
      <div className="p-2.5 w-full max-w-150 mx-auto bg-(--bg-900) transition-background transition-text duration-500 flex justify-between rounded-full shadow-2xl shadow-black/40 max-sm:relative">
        <h3 className="w-fit bg-(--bg-600)/20 transition-background transition-text duration-300 p-2.5 rounded-full flex items-center gap-1.25 relative">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
          </span>
          <span className=" text-[14px] text-(--text)">Frontend Developer</span>
        </h3>

        <div className="right max-sm:flex max-sm:items-center max-sm:gap-2.5 max-sm:bg-(--bg-600)/20 max-sm:rounded-full">
          <div className="pages">
            <button
              onClick={handelNav}
              data-nav-active={navActive || undefined}
              className="bars text-(--text) w-10 h-10 text-center content-center rounded-full data-nav-active:bg-(--bg-600)/20 hidden max-sm:block cursor-pointer">
              <FontAwesomeIcon icon={navActive ? faClose : faBars} />
            </button>

            <Nav active={navActive} />
          </div>

          <div className="setting h-12.5 absolute top-6.25 right-6.25 max-lg:top-7.5 max-sm:static max-sm:h-auto">
            <button
              onClick={handelSetting}
              data-setting-active={settingActive || undefined}
              className="h-10 w-10 bg-(--bg-900) rounded-full text-lg transition-background transition-rotate duration-300 hover:bg-(--bg-600)/20 origin-center data-setting-active:rotate-90 data-setting-active:bg-(--bg-600)/20 min-lg:hidden">
              <FontAwesomeIcon icon={faGear} />
            </button>

            <Tool active={settingActive} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
