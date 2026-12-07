import { Outlet } from "react-router";
import { Link, useOutletContext } from "react-router";

import collection from "../../assets/collection.avif";

import SelectedProduct from "./SelectedProduct.jsx";
function Home() {
  const { storeData, setStoreData } = useOutletContext();
  console.log(storeData);
  return (
    <>
      <div>
        <section
          className="mx-auto grid max-w-7xl gap-10
        px-6 py-16 lg:grid-cols-2 lg:items-center lg:py-24"
        >
          <div className="flex flex-col self-center gap-8 ">
            <h2 className="text-4xl md:text-7xl max-w-lg">
              Simplicity is the ultimate sophistication
            </h2>
            <span
              className="max-w-md text-base leading-relaxed
            text-neutral-500 "
            >
              Discover timeless essentials designed for everyday living. Less
              clutter, more meaning.
            </span>
            <Link
              to="store"
              className="bg-black text-white px-7 py-4 w-fit transition hover:bg-neutral-500"
            >
              Explore Collection
            </Link>
          </div>

          <div className="h-100 md:h-130">
            <img
              src={collection}
              alt="banner"
              className="h-full w-full object-cover self-start"
            ></img>
          </div>
        </section>
        <div>
          <SelectedProduct storeData={storeData} />
        </div>
      </div>
    </>
  );
}
export default Home;
