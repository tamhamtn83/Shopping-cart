import { Link, useSearchParams } from "react-router";
import CategoryUI from "./CategoryUI.jsx";
import DisplayProduct from "./DisplayProduct.jsx";
import { useOutletContext } from "react-router";

function Store() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {storeData} = useOutletContext();
  const {cartItem, setCartItem} = useOutletContext();
   const {setCountCartItems} = useOutletContext();
  return (
    <>
      <div className="pt-20">
        <section className="flex flex-col gap-3">
          <div className="flex flex-col justify-center items-center">
            <h1 className="text-4xl">All Our Products</h1>
          </div>
          <p
            className="max-w-3xl leading-relaxed mx-auto px-4 text-center
             "
          >
            Explore our entire collection of products. From everyday essentials
            to unique finds, discover everything you need in one place.
          </p>

          <div className="catergory-group flex justify-center w-full gap-3 ">
            <CategoryUI searchParams={searchParams} />
          </div>
        </section>
        
        <section>
          <DisplayProduct 
          searchParams={searchParams} 
          setSearchParams={setSearchParams}
          storeData={storeData}
          cartItem = {cartItem}
          setCartItem={setCartItem}
          setCountCartItems={setCountCartItems}

          />
        </section>
      </div>
    </>
  );
}
export default Store;
