import { FunctionComponent } from "react";
import Cards from "./components/Cards.js";
import Header from "./components/Header.js";
import NavBar from "./components/NavBar.js";
import StyledApp from "./components/StyledApp.js";

const App: FunctionComponent = function () {
  return (
    <StyledApp>
      <Header />
      <NavBar />
      <Cards />
    </StyledApp>
  );
};

export default App;
