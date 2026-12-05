

function DisplayProduct({searchParams,storeData}){

const currentCategory = searchParams.get("category") || null;
const filteredProduct = storeData.filter(item=> (item.category === currentCategory))

const product = filteredProduct.length >0 ? filteredProduct : storeData

    return(
        <>
            <div className="grid grid-cols-2 gap-5
          md:grid-cols-4 md:gap-7">
          {product.map((item) => (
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
        </>
    )
}
export default DisplayProduct

