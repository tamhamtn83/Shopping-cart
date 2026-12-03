
import { Outlet } from "react-router";
import { Link } from "react-router";

import collection from "../../assets/collection.avif";

function Home() {
  return (
    <>
      <div>
        <section>
          <div className="flex p-4">
            <div className="flex flex-col ">
              <h2 className="text-4xl max-w-lg">
                Simplicity is the ultimate sophistication.
              </h2>
              <span>
                Discover timeless essentials designed for everyday living. Less
                clutter, more meaning.
              </span>
              <Link to="store" className="bg-black text-white px-7 py-4 w-fit">
                Explore Collection
              </Link>
            </div>

            <div>
              <img src={collection} alt="banner" className="p-4"></img>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export default Home;
