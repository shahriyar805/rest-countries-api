import { useContext } from "react";
import { CountriesContext } from "./CountriesContext.js";

function useCountries() {
  const contextValue = useContext(CountriesContext);

  if (contextValue === undefined)
    throw new Error("CountriesContext was used outside the CountriesProvider.");

  return contextValue;
}

export { useCountries };
