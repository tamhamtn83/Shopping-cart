import Billing from "./Billing.jsx";

function DisplayCartProducts({ cartItem,setCartItem, setCountCartItems }) {

  function handleAddItem(e){
    const itemId = Number(e.target.id)
    setCartItem((prev) => prev.map(prev=> prev.id=== itemId ?{...prev, quantity: prev.quantity +1} : prev)  );
    
      
  }
  function handleDecreaseItem(e){
    const itemId = Number(e.target.id)
    setCartItem((prev) => prev.map(prev=> prev.id=== itemId ? {...prev, quantity: prev.quantity -1}: prev).filter(prev=>prev.quantity >0)  );
    
  }
  function handleDeleteItem(e){
    const itemId = Number(e.currentTarget.id)
    setCartItem((prev) => prev.filter(prev=>prev.id !== itemId))
    console.log("da xoa")
    setCountCartItems(prev=>prev-1)
  }

  return (
    <>
      <div className="pt-20 text-center">
        <div>
          <h1 className="text-4xl font-bold">Your Cart</h1>
          <p className="mx-auto max-w-3xl px-4 text-center text-sm leading-relaxed text-neutral-500 sm:text-base">
            Review your selected items below before proceeding to checkout make
            sure everything looks good
          </p>
        </div>
        <div className="mt-10 flex flex-col gap-10 lg:mt-15 lg:flex-row lg:gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-8">
            {cartItem.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 sm:h-50 sm:flex-row"
              >
                <div className="flex aspect-square w-full items-center justify-center rounded-md bg-gray-100 sm:h-full sm:w-auto">
                  <img
                    src={item.image}
                    className="h-4/5 w-4/5 object-contain"
                  ></img>
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1">
                  <div className="flex justify-between gap-2">
                    <p className="text-2xl text-start font-bold">
                      {item.title}
                    </p>
                    <p className="text-lg font-bold">${item.price}</p>
                  </div>

                  <p className="text-sm text-start">{item.description}</p>

                  <div className="flex flex-row justify-between items-center ">
                    <div className="flex items-center gap-3 px-2 py-1">
                      <button 
                      onClick={handleDecreaseItem}
                      id={item.id} 
                      className="cursor-pointer rounded-full bg-slate-100 p-1 transition-colors duration-300 hover:scale-105 hover:bg-slate-300">
                        -
                      </button>
                      <p>{item.quantity}</p>
                      <button 
                      onClick={handleAddItem}
                      id={item.id} 
                      className="cursor-pointer rounded-full bg-slate-100 p-1 transition-colors duration-300 hover:scale-105 hover:bg-slate-300">
                        +
                      </button>
                    </div>
                    <button 
                    className="cursor-pointer"
                    id={item.id}
                    onClick={handleDeleteItem}>
                      <i  className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
           <Billing cartItem={cartItem} />
        </div>
      </div>
     
    </>
  );
}
export default DisplayCartProducts;
