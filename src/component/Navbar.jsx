import { Link } from "react-router";
import { useState } from "react";

function Navbar() {
  const [currentPage, setCurrentPage] = useState("home");
  const [menuToggle, setMenuToggle] = useState(false);

  function toggleMenu() {
    if (!menuToggle) {
      setMenuToggle(true);
    } else {
      setMenuToggle(false);
    }
  }
  return (
    <>
      <div className="md:hidden">
        {!menuToggle && (
          <button className="cursor-pointer" onClick={toggleMenu}>
            <i className="fa-solid fa-bars"></i>
          </button>
        )}
        {menuToggle && (
          <div className="flex flex-col items-center justify-center">
            <button onClick={toggleMenu} className="md:hidden cursor-pointer">
              <i className="fa-solid fa-x"></i>
            </button>
            
              {currentPage === "home" && (
                <nav className="flex flex-col md:hidden">
                  <Link to="/" className="text-black font-bold"> Home</Link>
                  <Link to="store" className="text-gray-400"> Store</Link>
                </nav>
              )}
              {currentPage === "store" && (
                <nav className="flex flex-col md:hidden">
                    <Link to="/" className="text-gray-400"> Home</Link>
                    <Link to="store" className="text-black font-bold"> Store</Link>
                </nav>
              )}
              
          </div>
        )}
      </div>
      <nav className="hidden md:flex md:flex-row md:justify-between md:gap-4">
        <Link to="/"> Home</Link>
        <Link to="store"> Store</Link>
      </nav>
    </>
  );
}
export default Navbar;
