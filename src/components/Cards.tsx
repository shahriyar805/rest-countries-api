import { FunctionComponent } from "react";
import { useCountries } from "../contexts/useCountries.js";
import Card from "./Card.js";
import CardDetails from "./CardDetails.js";

const Cards: FunctionComponent = function () {
  const {
    countriesData,
    isLoading,
    loadingFailed,
    searchQuery,
    region,
    chosenCountryIndex,
  } = useCountries();

  if (isLoading) return null;

  if (loadingFailed)
    return (
      <p className="flex justify-center px-6 pb-16 text-lg font-semibold text-very-dark-blue-light-mode dark:text-white sm:px-16">
        Sorry, there was an error trying to load countries data.
      </p>
    );

  if (chosenCountryIndex !== -1)
    return <CardDetails country={countriesData[chosenCountryIndex]} />;

  return (
    <ul className="grid grid-cols-1 gap-10 scroll-smooth px-16 pb-12 sm:grid-cols-2 lg:grid-cols-4">
      {countriesData.map((country, i) => {
        if (
          searchQuery &&
          !country.name.common
            .toLowerCase()
            .includes(searchQuery.trim().toLowerCase())
        )
          return;

        if (region !== "All" && country.region === region)
          return <Card key={i} country={country} countryIndex={i} />;
        else if (region === "All")
          return <Card key={i} country={country} countryIndex={i} />;
      })}
    </ul>
  );
};

export default Cards;
