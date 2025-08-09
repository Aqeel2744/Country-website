import footerData from "../api/footerData.json";
import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import { NavLink } from 'react-router-dom'

const Footer = () => {

  const footerIcon = {
    MdPlace: <MdPlace />,
    IoCallSharp: <IoCallSharp />,
    TbMailPlus: <TbMailPlus />,
  };


  return (
    <>
      <footer className="footer-section">

        <div className="footer-grid">

          {footerData.map((Data, index) => (
            <div className="footer-contact" key={index}>
              <div className="icon">{footerIcon[Data.icon]}</div>
              <div className="footer-contact-text">
                <p>{Data.title}</p>
                <p>{Data.details}</p>
              </div>
            </div>
          ))}

        </div>

        <div className="footer-grid2">

          <div className="left-footercontent">
            <p>
              Copyright &copy; 2024, All Right Reserved
            </p>
          </div>

          <div className="right-footermenu">
            <ul>

              <li>
                <NavLink to="/">Home</NavLink>
              </li>

              <li>
                <NavLink to="/contact" target="_blank" > Contact</NavLink>
              </li>

            </ul>
          </div>

        </div>

      </footer>
    </>
  )
}

export default Footer