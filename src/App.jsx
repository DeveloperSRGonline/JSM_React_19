import { useState } from "react";
import Search from "./components/Search";

const App = () => {
  // for search functionality's state management
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
        </header>
        <Search 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} />
      </div>
    </main>
  );
};

export default App;
