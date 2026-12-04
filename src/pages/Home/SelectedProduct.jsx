import { Link } from "react-router";

function SelectedProduct({ storeData }) {
  const featuredProduct = storeData.slice(0, 4);
  console.log(featuredProduct);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-row justify-between p-4 ">
          <h2 className="text-3xl">Featured Products</h2>
          <Link to="store" className="cursor-pointer hover:text-neutral-500">View all product</Link>
        </div>
        <div className="grid grid-cols-2 gap-5
          md:grid-cols-4 md:gap-7">
          {featuredProduct.map((item) => (
            <div key={item.id}>
              <div className="overflow-hidden">
                <img src={item.image} className="aspect-4/5 w-full object-cover
            transition-transform duration-500
            "></img>
              </div>
              <div className="mt-3 flex justify-between gap-3">
                <p>{item.title}</p>
                <span className="text-neutral-500">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export default SelectedProduct;
