import { useState, useEffect } from "react";
import GetStoreData from "./component/Api.jsx";
import Home from "./pages/Home/Home.jsx";

import { Link, Outlet } from "react-router";

import Navbar from "./component/Navbar.jsx";
function App() {
  const [storeData, setStoreData] = useState();
  const [isOpen, setIsOpen] = useState()
  useEffect(() => {
    async function getData() {
      const data = await GetStoreData();
      setStoreData(data);
    }
    getData();
  }, []);
  console.log(storeData);
  return (
    <>
      <div className="content">
        <div className="flex flex-col items-center md:flex md:flex-row md:justify-between md:gap-4">

          <Link to="/" className="text-3xl justify-center">Shrek's Store</Link>
          <div className="nav-bar">
            <Navbar/>
          </div>
          <div>
            <Link>
              <i className="fa-solid fa-cart-shopping"></i>
             </Link>
          </div>
          </div>
      
        <div className="content">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default App;
