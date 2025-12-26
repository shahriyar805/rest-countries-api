import React from "react";
import Borders from "./Borders.js";
import { Country } from "../contexts/types.js";

interface CardDetailsProps {
  country: Country;
}

const CardDetails: React.FC<CardDetailsProps> = function ({ country }) {
  const {
    name,
    capital: capitals,
    tld: tlds,
    currencies,
    languages,
    borders: bordersCCA3,
  } = country;

  const nativeNameKeys = Object.keys(name.nativeName);
  const nativeName = name.nativeName[nativeNameKeys[0]].common;

  const currenciesKeys = Object.keys(currencies);
  const languagesKeys = Object.keys(languages);

  return (
    <div className="mx-6 grid grid-cols-1 pb-12 sm:mx-16 lg:grid-cols-2 lg:gap-16">
      <img
        src={country.flags.png}
        alt={country.flags.alt}
        className="aspect-[3/2] w-full overflow-hidden object-cover shadow-md lg:max-h-[18rem] lg:max-w-[27rem]"
      />

      <div className="relative">
        <h3 className="pb-6 pt-8 text-xl font-bold sm:py-6">{name.common}</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-6">
          <div className="pb-8">
            <p>
              <span className="font-semibold">Native Name: </span>
              {nativeName}
            </p>
            <p>
              <span className="font-semibold">Population: </span>
              {country.population.toLocaleString()}
            </p>
            <p>
              <span className="font-semibold">Region: </span>
              {country.region}
            </p>
            <p>
              <span className="font-semibold">Sub Region: </span>
              {country.subregion}
            </p>
            <p>
              <span className="font-semibold">Capital: </span>
              {capitals.map((capital, i) =>
                i === capitals.length - 1 ? capital : `${capital}, `,
              )}
            </p>
          </div>
          <div className="pb-8">
            <p>
              <span className="font-semibold">Top Level Domains: </span>
              {tlds.map((tld, i) => (i === tlds.length - 1 ? tld : `${tld}, `))}
            </p>
            <p>
              <span className="font-semibold">Currencies: </span>
              {currenciesKeys.map((key, i) =>
                i === currenciesKeys.length - 1
                  ? currencies[key].name
                  : `${currencies[key].name}, `,
              )}
            </p>
            <p>
              <span className="font-semibold">Languages: </span>
              {languagesKeys.map((key, i) =>
                i === languagesKeys.length - 1
                  ? languages[key]
                  : `${languages[key]}, `,
              )}
            </p>
          </div>
        </div>

        <Borders bordersCCA3={bordersCCA3} />
      </div>
    </div>
  );
};

export default CardDetails;
