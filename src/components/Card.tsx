import React from "react";
import { useCountries } from "../contexts/useCountries.js";
import { Country } from "../contexts/types.js";

interface CardProps {
  country: Country;
  countryIndex: number;
}

const Card: React.FC<CardProps> = function ({ country, countryIndex }) {
  const { dispatch } = useCountries();

  return (
    <li
      className="cursor-pointer rounded-md bg-white shadow-md dark:bg-dark-blue"
      role="button"
      onClick={() =>
        dispatch({
          type: "countries/openCountryDetails",
          payload: countryIndex,
        })
      }
    >
      <img
        src={country.flags.png}
        alt={country.flags.alt}
        className="aspect-[5/3] w-full overflow-hidden rounded-t-md object-cover shadow-md"
      />
      <h3 className="px-8 py-4 text-xl font-bold">{country.name.common}</h3>
      <div className="px-8 pb-8">
        <p>
          <span className="font-semibold">Population: </span>
          {country.population.toLocaleString()}
        </p>
        <p>
          <span className="font-semibold">Region: </span>
          {country.region}
        </p>
        <p>
          <span className="font-semibold">Capital: </span>
          {country.capital.map((c, i) =>
            i === country.capital.length - 1 ? c : `${c}, `,
          )}
        </p>
      </div>
    </li>
  );
};

export default Card;
