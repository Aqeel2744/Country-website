import { FaLongArrowAltRight } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Herosection = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/country');
  };

  return (
    <>
      <main className="container">

        <div className="container-text" data-aos="fade-right">
          <h1 className="heading-xl">
            Explore the World, One Country at a Time.
          </h1>
          <p className="paragraph" data-aos="fade-up" data-aos-delay="200">
            Discover the history, culture, and beauty of every nation. Sort,
            search, and filter through countries to find the details you need.
          </p>
          <button
            className="btn btn-darken btn-inline bg-white-box"
            onClick={handleClick}
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            Start Exploring <FaLongArrowAltRight />
          </button>
        </div>


        <div className="container-image" data-aos="fade-left">
          <img src="/images/world.png" alt="world map" />
        </div>
      </main>
    </>
  );
};

export default Herosection;
