import Display from "./dispayCard";
import Search from "./searchBar";
import React, { useEffect, useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searchTerm) return;

    async function fetchData() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${searchTerm}`,
        );

        if (!response.ok) {
          throw new Error("Country not found, maybe Check your spelling");
        }

        const data = await response.json();
        const c = data[0];

        setCountry({
          name: c.name.common,
          capital: c.capital?.[0],
          region: c.region,
          population: c.population.toLocaleString(),
          flag: c.flags.png,
        });
      } catch (err) {
        setError(err.message);
        setCountry(null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [searchTerm]);

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  return (
    <div className="container">
      <h1>Find out your Country's Info!</h1>
      <Search search={handleSearch} />
      {loading && <p>Loading country...</p>}
      {error && <p className="error">{error}, Check your Internet Connection</p>}
      {country && <Display found={country} />}
    </div>
  );
}

export default App;
