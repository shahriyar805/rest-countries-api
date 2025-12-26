import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { useCountries } from "../contexts/useCountries.js";

interface FilterProps {
  title: string;
  options: string[];
}

const Filter: React.FC<FilterProps> = function ({ title, options }) {
  const { loadingFailed, openFilter, dispatch } = useCountries();

  return (
    <div className="relative">
      <button
        className="mb-1 flex w-52 appearance-none justify-between rounded-md bg-white px-6 py-4 shadow-md focus:outline-none dark:bg-dark-blue"
        onClick={() => dispatch({ type: "countries/toggleFilter" })}
        disabled={loadingFailed}
      >
        {title}
        <span className="flex-center dark:text-white">
          <IoIosArrowDown size={16} />
        </span>
      </button>

      {openFilter && (
        <ul className="absolute w-52 rounded-md bg-white shadow-md dark:bg-dark-blue">
          {options.map((option, i) => (
            <li
              role="button"
              key={option}
              className={`px-6 pb-2 ${i === 0 && "pt-2"}`}
              onClick={() =>
                dispatch({ type: "countries/changeRegion", payload: option })
              }
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Filter;
