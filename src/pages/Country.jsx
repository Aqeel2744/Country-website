import { useEffect, useState, useTransition } from "react";
import { NavLink } from "react-router-dom";
import Loader from "../components/Loader";
import SearchFilter from "../components/SearchFilter";


const Country = () => {
  const [Country, setCountry] = useState([]);
  const [isPending, startTransition] = useTransition();

  // for search and option functionality
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch(`https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags`);
      const data = await api.json();
      console.log(data);


      startTransition(() => {
        setCountry(data);
      });
    };
    fetchData();
  }, []);


  const searchCountry = (Country) => {
    if (search) {
      return Country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return Country;
  }


  const filterRegion = (country) => {
    if (filter === "All") return country;
    return country.region === filter;
  };

  const filterCountries = Country.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );
  return (
    <>
      {isPending && <Loader />}

      {/* search filter component call on country page */}
      <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} Country={Country }setCountry={setCountry} />

      <div className="country-wrapper">
        { filterCountries.map((currC, index) => (
          <div key={index} className="country-card"  >
            
            <img src={currC.flags.png} alt={currC.flags.alt} className="country-image" />
            <h2 className="country-h2">{currC.name.common}</h2>
            <p className="country-p"><strong>Capital:</strong> {currC.capital}</p>
            <p className="country-p"><strong>Region:</strong> {currC.region}</p>
            <p className="country-p"><strong>Population:</strong> {currC.population.toLocaleString()}</p>
            <NavLink to={`/country/${encodeURIComponent(currC.name.common)}`}>
              <button className="country-btn">Read More</button>
            </NavLink>

          </div>
        ))}
      </div>
    </>
  );
};

export default Country;
