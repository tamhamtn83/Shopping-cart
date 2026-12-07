import { useState, useEffect, use } from "react";
import GetStoreData from "./component/Api.jsx";
import Home from "./pages/Home/Home.jsx";

import { Link, Outlet } from "react-router";


import Navbar from "./Ui/Navbar.jsx";
import CartUI from "./Ui/CartUI.jsx";
function App() {
  const [storeData, setStoreData] = useState();
  const [loading, setLoading] = useState(true);
  const [cartItem, setCartItem] =useState([]);
  const [countCartItems, setCountCartItems] = useState(0)

  console.log(cartItem)
console.log(storeData)
  useEffect(() => {
    async function getData() {
      const data = await GetStoreData();
      setStoreData(data);
      setLoading(false);
    }
    getData();
  }, []);

  
  return (
    <>
      <div className="content px-10 pt-5">
        {/*HEADER */}
        <div className="flex flex-col items-center px-10 pt-5 md:flex md:flex-row md:justify-between  md:gap-4">
          <Link to="/" className="text-3xl justify-center flex-1">
            Shrek's Store
          </Link>
          <div className="nav-bar">
            <Navbar />
          </div>
          <div className="cart flex flex-1 justify-end">
            <CartUI countCartItems={countCartItems} />
          </div>
        </div>
        {(!loading)&&(
          <div className="content">
          <Outlet context={{storeData,cartItem,setCartItem, setCountCartItems}} />
        </div>
        )}
        {(loading)&&(
          <div className="content">
          <h1>Loading....</h1>
        </div>
        )}
        
      </div>
    </>
  );
}

export default App;
