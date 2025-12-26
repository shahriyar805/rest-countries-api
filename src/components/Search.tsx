import React, { FunctionComponent } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { useCountries } from "../contexts/useCountries.js";

const Search: FunctionComponent = function () {
  const { loadingFailed, searchQuery, invalidInput, dispatch } = useCountries();

  const handleSearchInput = function (e: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = e.currentTarget.value;

    if (/^[a-zA-Z ]*$/.test(inputValue))
      dispatch({
        type: "countries/changeSearchQuery",
        payload: e.currentTarget.value,
      });
    else dispatch({ type: "countries/invalidInput" });
  };

  return (
    <div className="mb-4">
      <div className="flex rounded-md bg-white py-4 shadow-md dark:bg-dark-blue">
        <div className="flex-center rounded-md bg-white pl-4 pr-3 text-gray-500 dark:bg-dark-blue dark:text-white">
          <IoSearchSharp size={20} />
        </div>
        <input
          type="text"
          className="w-full rounded-md pr-4 focus:outline-none dark:bg-dark-blue placeholder:dark:text-white lg:w-[28rem]"
          placeholder="Search for a country..."
          value={searchQuery}
          onChange={handleSearchInput}
          disabled={loadingFailed}
        />
      </div>
      <p
        className={`absolute h-6 pl-4 text-red-500 ${invalidInput ? "visible" : "invisible"}`}
      >
        Please enter alphabets and spaces only.
      </p>
    </div>
  );
};

export default Search;
