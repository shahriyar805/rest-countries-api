import React, { ReactNode, useEffect } from "react";
import { Action, Country, State } from "./types";

const CountriesContext = React.createContext<
  | {
      countriesData: Country[];
      isLoading: boolean;
      loadingFailed: boolean;
      searchQuery: string;
      invalidInput: boolean;
      openFilter: boolean;
      region: string;
      chosenCountryIndex: number;
      isDarkMode: boolean;
      dispatch: React.Dispatch<Action>;
    }
  | undefined
>(undefined);

const initialState: State = {
  countriesData: [],
  isLoading: true,
  loadingFailed: false,
  searchQuery: "",
  invalidInput: false,
  openFilter: false,
  region: "All",
  chosenCountryIndex: -1,
  isDarkMode: false,
};

const reducer = function (state: State, action: Action): State {
  switch (action.type) {
    case "countries/setData":
      return { ...state, countriesData: action.payload, isLoading: false };
    case "countries/loadingFailed":
      return { ...state, isLoading: false, loadingFailed: true };
    case "countries/changeSearchQuery":
      return { ...state, invalidInput: false, searchQuery: action.payload };
    case "countries/invalidInput":
      return { ...state, invalidInput: true };
    case "countries/toggleFilter":
      return { ...state, openFilter: !state.openFilter };
    case "countries/changeRegion":
      return { ...state, region: action.payload, openFilter: false };
    case "countries/openCountryDetails":
      return {
        ...state,
        chosenCountryIndex: action.payload,
        invalidInput: false,
        openFilter: false,
      };
    case "countries/closeCountryDetails":
      return { ...state, chosenCountryIndex: -1 };

    case "theme/toggleDarkMode":
      return { ...state, isDarkMode: !state.isDarkMode };
    case "theme/setDarkMode":
      return { ...state, isDarkMode: true };

    default:
      throw new Error(
        "Invalid action type for CountriesContext reducer function.",
      );
  }
};

interface CountriesProviderProps {
  children: ReactNode;
}

const CountriesProvider: React.FC<CountriesProviderProps> = function ({
  children,
}) {
  const [
    {
      countriesData,
      isLoading,
      loadingFailed,
      searchQuery,
      invalidInput,
      openFilter,
      region,
      chosenCountryIndex,
      isDarkMode,
    },
    dispatch,
  ] = React.useReducer(reducer, initialState);

  useEffect(function () {
    const fetchCountries = async function () {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/independent?status=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags,cca3",
        );
        // &fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags,cca3
        const json = await res.json();
        dispatch({ type: "countries/setData", payload: json });
      } catch {
        dispatch({ type: "countries/loadingFailed" });
      }
    };

    fetchCountries();
  }, []);

  useEffect(function () {
    const darkMode = localStorage.getItem("isDarkMode");

    if (darkMode === "true") {
      window.document.documentElement.classList.add("dark");
      dispatch({ type: "theme/setDarkMode" });
    }
  }, []);

  return (
    <CountriesContext.Provider
      value={{
        countriesData,
        isLoading,
        loadingFailed,
        searchQuery,
        invalidInput,
        openFilter,
        region,
        chosenCountryIndex,
        isDarkMode,
        dispatch,
      }}
    >
      {children}
    </CountriesContext.Provider>
  );
};

export { CountriesContext, CountriesProvider };
