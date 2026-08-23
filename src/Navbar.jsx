import "./Navbar.css";
import logo from "./assets/logo.png";

function Navbar({ websitename }) {
  return (
    <>
      <div className="navbar">

        <div className="logo">
          <h3>{websitename}</h3>
          <p>v.02 / Swiss Grid</p>
        </div>

        <div className="links">
          <ul>
            <li>Index</li>
            <li>Archive</li>
            <li>
              <img src={logo} alt="Logo" />
            </li>
          </ul>
        </div>

      </div>

      <hr />
    </>
  );
}

export default Navbar;