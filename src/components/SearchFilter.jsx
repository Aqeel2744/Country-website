

const SearchFilter = ({ search, setSearch, filter, setFilter, Country, setCountry }) => {

  const sortCountries = (value) => {
    const sortedCountries = [...Country].sort((a, b) => {
      return value === 'asc' ? a.name.common.localeCompare(b.name.common) : b.name.common.localeCompare(a.name.common)
    });
    setCountry(sortedCountries);
  }


  return (
    <>
      <section className="section-searchFilter container">

        <div>
          <input type="text" placeholder="search" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>

        <div>
          <button className="filterbtn" onClick={() => sortCountries("asc")}>Asc</button>
        </div>

        <div>
          <button className="filterbtn" onClick={() => sortCountries("dsc")}>Dsc</button>
        </div>

        <div>
          <select className="select-section" value={filter} onChange={(event) => setFilter(event.target.value, event.preventDefault)} >
            <option value="all">All</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>
        </div>

      </section>
    </>
  )
}

export default SearchFilter