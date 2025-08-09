import countryData from '../api/countryData.json';

const About = () => {
  return (
    <>
      <h2 className="main-title" data-aos="fade-down">
        Here are the Interesting Facts
        <br />
        we’re proud of
      </h2>

      <div className="cards-container">
        {countryData.map((Data, index) => (
          <div className="card" key={Data.id} data-aos="fade-up" data-aos-delay={index * 100}>
            <p className="card-title">{Data.countryName}</p>
            <p>
              <span className="card-description">Capital:</span>
              {Data.capital}
            </p>
            <p>
              <span className="card-description">Population:</span>
              {Data.population}
            </p>
            <p>
              <span className="card-description">Interesting Fact:</span>
              {Data.interestingFact}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default About;
