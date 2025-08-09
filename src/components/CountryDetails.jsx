import { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";

import Loader from "../components/Loader"; 

const CountryDetails = () => {
  const { id } = useParams(); // this id is the country name passed in URL
  const [country, setCountry] = useState(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const fetchData = async () => {
        const api = await fetch(`https://restcountries.com/v3.1/name/${id}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`);
        const data = await api.json();
        startTransition(() => {
          setCountry(data[0]); // get the first result
        });
    };
    fetchData();
  }, [id]);

  if (isPending || !country) return <Loader />;

  return (
    <div className="details-container">
      <div className="details-card">
        <img src={country.flags.svg} alt={country.name.common} className="details-flag" />
        <div className="details-content">
          <h1 className="details-title">{country.name.common}</h1>
          <div className="details-info">
            <p><strong>Capital:</strong> {country.capital}</p>
            <p><strong>Region:</strong> {country.region}</p>
            <p><strong>Subregion:</strong> {country.subregion}</p>
            <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
            <p><strong>TLD:</strong> {country.tld?.join(', ') || 'None' }</p>
            <p><strong>Languages:</strong> {Object.values(country.languages || {}).join(', ')}</p>
            <p><strong>Currencies:</strong> {Object.values(country.currencies || {}).map(c => c.name).join(', ')}</p>
            <p><strong>Borders:</strong> {country.borders?.join(', ') || 'None'}</p>
          </div>
           <NavLink to={"/country"}>
              <button className="countryDetails-btn">Go Back</button>
            </NavLink>
        </div>
    
      </div>
    </div>
  )
}

  export default CountryDetails;
