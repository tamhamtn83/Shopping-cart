
import { Outlet } from "react-router";
import { Link } from "react-router";

import collection from "../../assets/collection.avif";

function Home() {
  return (
    <>
      <div>
        <section>
          <div className="mx-auto grid max-w-7xl gap-10
        px-6 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
            <div className="flex flex-col self-start gap-3 ">
              <h2 className="text-6xl max-w-lg">
                Simplicity is the ultimate sophistication
              </h2>
              <span className="text-gray-500">
                Discover timeless essentials designed for everyday living. Less
                clutter, more meaning.
              </span>
              <Link to="store" className="bg-black text-white px-7 py-4 w-fit transition hover:bg-neutral-500">
                Explore Collection
              </Link>
            </div>

            <div>
              <img src={collection} alt="banner" className="h-full w-full object-cover self-start"></img>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export default Home;
