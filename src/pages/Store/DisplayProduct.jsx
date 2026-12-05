function DisplayProduct({ searchParams, setSearchParams, storeData }) {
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
        <div
          className="grid grid-cols-2 gap-5
          md:grid-cols-4 md:gap-7"
        >
          {filteredProduct.map((item) => (
            <div key={item.id}>
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  className="aspect-4/5 w-full object-cover
            transition-transform duration-500
            "
                ></img>
              </div>
              <div className="mt-3 flex justify-between gap-3">
                <p>{item.title}</p>
                <span className="text-neutral-500">{item.price}</span>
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
