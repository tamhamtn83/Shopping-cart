import { Link, useSearchParams } from "react-router";
import CategoryUI from "./CategoryUI.jsx";
import DisplayProduct from "./DisplayProduct.jsx";
import { useOutletContext } from "react-router";

function Store() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {storeData} = useOutletContext();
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
        <div className="flex justify-end pt-4 pb-4">
          <input type="text" className=" border rounded-md  border-solid border-black p-2"/>
        </div>
        <section>
          <DisplayProduct 
          searchParams={searchParams} 
          storeData={storeData}
          />
        </section>
      </div>
    </>
  );
}
export default Store;
