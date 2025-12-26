import { FunctionComponent } from "react";
import { BsArrowLeft } from "react-icons/bs";
import { useCountries } from "../contexts/useCountries.js";
import Search from "./Search.js";
import Filter from "./Filter.js";

const NavBar: FunctionComponent = function () {
  const { region, chosenCountryIndex, dispatch } = useCountries();

  if (chosenCountryIndex !== -1)
    return (
      <div className="sticky top-32 z-10 bg-very-light-gray px-6 pb-16 pt-10 dark:bg-very-dark-blue-dark-mode sm:top-24 sm:p-16">
        <button
          className="dark:dark-blue flex gap-2 rounded-sm bg-white px-6 py-2 shadow-md dark:bg-dark-blue"
          onClick={() => dispatch({ type: "countries/closeCountryDetails" })}
        >
          <span className="flex-center">
            <BsArrowLeft />
          </span>
          <span>Back</span>
        </button>
      </div>
    );

  return (
    <div className="sticky top-32 z-10 flex flex-col justify-between gap-6 bg-very-light-gray px-6 pb-8 pt-10 dark:bg-very-dark-blue-dark-mode sm:top-24 sm:flex-row sm:px-16">
      <Search />
      <Filter
        title={`${region === "All" ? "Filter by Region" : region}`}
        options={["All", "Africa", "Americas", "Asia", "Europe", "Oceania"]}
      />
    </div>
  );
};

export default NavBar;
