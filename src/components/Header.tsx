import { FunctionComponent } from "react";
import { IoMoonOutline, IoMoonSharp } from "react-icons/io5";
import { useCountries } from "../contexts/useCountries.js";

const Header: FunctionComponent = function () {
  const { dispatch } = useCountries();

  const toggleDarkMode = function () {
    window.document.documentElement.classList.toggle("dark");

    const isDark = window.document.documentElement.classList.contains("dark");
    localStorage.setItem("isDarkMode", String(isDark));

    dispatch({ type: "theme/toggleDarkMode" });
  };

  return (
    <div className="sticky top-0 z-20 flex items-start justify-between bg-white px-6 py-12 shadow-md dark:bg-dark-blue sm:px-16 sm:py-8">
      <h2 className="text-2xl font-bold">Where in the world?</h2>
      <div
        className="flex space-x-2 font-semibold"
        role="button"
        onClick={toggleDarkMode}
      >
        <IoMoonOutline className="text-2xl text-very-dark-blue-light-mode dark:hidden" />
        <IoMoonSharp className="hidden text-2xl text-white dark:block" />
        <h3 className="text-xl">Dark Mode</h3>
      </div>
    </div>
  );
};

export default Header;
