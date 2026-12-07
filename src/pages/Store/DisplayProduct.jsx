function DisplayProduct({
  searchParams,
  setSearchParams,
  storeData,
  cartItem,
  setCartItem,
  setCountCartItems
}) {
  const currentCategory = searchParams.get("category") || null;
  const searchQuery = searchParams.get("q") || "";
   

  function handleSearchChange(e) {
    const searchValue = e.target.value;

    setSearchParams((prev) => {
      if (searchValue.trim() === "") {
        prev.delete("q");
      } else {
        prev.set("q", searchValue);
      }
      return prev;
    });
  }
  function handleAddCart(e) {
    const itemId = Number(e.target.id);
    const item = storeData.find((item) => item.id === itemId);
    console.log(item);
    const existingItem = cartItem.find(item=>item.id === itemId);

    if(existingItem){
      setCartItem((prev) => prev.map(prev=> prev.id=== itemId ? {...prev, quantity: prev.quantity +1}: prev)  );
      
    }
    else{
      setCartItem((prev) => [...prev,{...item, quantity: 1}]);
      setCountCartItems(prev=>prev+1)
    }
    
    
  }



  const filteredProduct = storeData.filter((item) => {
    const matchCatergory =
      !currentCategory || item.category === currentCategory;

    const matchSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchCatergory && matchSearch;
  });

  const checkAvailbility = filteredProduct.length > 0 ? true : false;

  return (
    <>
      <div className="flex justify-end pt-4 pb-4">
        <input
          onChange={handleSearchChange}
          type="text"
          className=" border rounded-md  border-solid border-black p-2"
        />
      </div>
      {checkAvailbility && (
        <div className="mt-8 grid grid-cols-[repeat(auto-fill,200px)] justify-center gap-10 sm:justify-between">
          {filteredProduct.map((item) => (
            <div className="flex h-full flex-col group" key={item.id}>
              <div
                className="flex h-52 items-center justify-center overflow-hidden rounded-lg bg-gray-100 p-4
            "
              >
                <img
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  src={item.image}
                ></img>
              </div>
              <div className="mt-3 flex flex-col justify-between gap-1">
                <p className="mt-2 min-h-12 line-clamp-2 font-semibold">
                  {item.title}
                </p>
                <p className="flex items-center gap-1">
                  <i
                    className="fa-solid fa-star"
                    style={{ color: "rgb(255, 212, 59)" }}
                  ></i>
                  {item.rating.rate}(
                  <span className="text-xs">{item.rating.count}</span>)
                </p>
                <div className="flex items-center gap-3 px-2 py-1">
                  <p className="font-bold font-serif">{item.price}$</p>
                  <button
                    id={item.id}
                    onClick={handleAddCart}
                    className="cursor-pointer w-28 border-solid border-2 border-slate-500 rounded-full py-1 px-2 hover:bg-black hover:text-white hover:border-black transition-all duration-300 ease"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {!checkAvailbility && (
        <div className="flex justify-center pt-30">
          <h1 className="text-3xl">Sorry, no items found</h1>
        </div>
      )}
    </>
  );
}
export default DisplayProduct;
