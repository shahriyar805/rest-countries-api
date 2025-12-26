interface CountryNativeName {
  official: string;
  common: string;
}

interface CountryName {
  common: string;
  official: string;
  nativeName: Record<string, CountryNativeName>;
}

interface CountryFlags {
  png: string;
  alt: string;
  svg: string;
}

interface Currency {
  name: string;
  symbol: string;
}

export interface Country {
  name: CountryName;
  population: number;
  region: string;
  subregion: string;
  capital: string[];
  tld: string[];
  currencies: Record<string, Currency>;
  languages: Record<string, string>;
  borders: string[];
  flags: CountryFlags;
  cca3: string;
}

export interface State {
  countriesData: Country[];
  isLoading: boolean;
  loadingFailed: boolean;
  searchQuery: string;
  invalidInput: boolean;
  openFilter: boolean;
  region: string;
  chosenCountryIndex: number;
  isDarkMode: boolean;
}

export type Action =
  | { type: "countries/setData"; payload: Country[] }
  | { type: "countries/loadingFailed" }
  | { type: "countries/changeSearchQuery"; payload: string }
  | { type: "countries/invalidInput" }
  | { type: "countries/toggleFilter" }
  | { type: "countries/changeRegion"; payload: string }
  | { type: "countries/openCountryDetails"; payload: number }
  | { type: "countries/closeCountryDetails" }
  | { type: "theme/toggleDarkMode" }
  | { type: "theme/setDarkMode" };
