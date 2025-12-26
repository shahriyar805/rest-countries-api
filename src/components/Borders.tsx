import React from "react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useCountries } from "../contexts/useCountries.js";

interface BordersProps {
  bordersCCA3: string[];
}

const Borders: React.FC<BordersProps> = function ({ bordersCCA3 }) {
  const { countriesData, isDarkMode, dispatch } = useCountries();
  const scrollBarTheme = isDarkMode ? "os-theme-light" : "os-theme-dark";

  return (
    <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-center">
      <span className="whitespace-nowrap text-lg font-semibold">
        Border Countries:
      </span>
      <OverlayScrollbarsComponent
        defer
        options={{
          overflow: { x: "scroll", y: "hidden" },
          scrollbars: {
            theme: scrollBarTheme,
            autoHide: "move", // 'never' | 'leave' | 'move' | 'scroll' – shows on hover/move
            visibility: "auto",
          },
        }}
      >
        <ul className="flex gap-2 py-2">
          {bordersCCA3.map((borderCCA3) => {
            const borderIndex = countriesData.findIndex(
              (c) => c.cca3 === borderCCA3,
            );
            const borderCountry = countriesData[borderIndex];

            if (!borderCountry) return;

            return (
              <li
                key={borderCCA3}
                className="flex-center min-w-32 shrink-0 whitespace-nowrap rounded-sm bg-white px-4 py-2 shadow-md dark:bg-dark-blue"
                role="button"
                onClick={() =>
                  dispatch({
                    type: "countries/openCountryDetails",
                    payload: borderIndex,
                  })
                }
              >
                {borderCountry?.name.common}
              </li>
            );
          })}
        </ul>
      </OverlayScrollbarsComponent>
    </div>
  );
};

export default Borders;
