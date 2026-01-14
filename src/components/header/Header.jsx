import { FaHouseUser, FaRegUser } from "react-icons/fa";
import { RiShoppingCartFill } from "react-icons/ri";


import "./Header.css"


const Header = () => {
  return (
    <div className="hdr">
      <a className="hdr-logo" href="/">
        <span>Dudeshape</span>
      </a>

      <nav className="hdr-nav">
        <ul className="hdr-nav">
          <li>
            <a className="hdr-link" href="#">
              Home
            </a>
          </li>

          <li>
            <a className="hdr-link" href="#">
              Products
            </a>
          </li>

          <li>
            <a className="hdr-link" href="#">
              About Us
            </a>
          </li>

          <li>
            <a className="hdr-link" href="#">
              Contact Us
            </a>
          </li>
        </ul>
      </nav>

      <div className="hdr-icons">
        <FaRegUser  className="icon"/>
        <FaHouseUser />
        <RiShoppingCartFill className="icon" />
      </div>
    </div>
  );
};

export default Header;