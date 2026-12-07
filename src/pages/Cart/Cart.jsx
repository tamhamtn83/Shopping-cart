import { useOutletContext } from "react-router"


function Cart(){
    const {cartItem,setCartItem} = useOutletContext();


    return(
        <>
            <div className="pt-20 text-center">
                <div>
                    <h1 className="text-4xl font-bold">Your Cart</h1>
                    <p className="mx-auto max-w-3xl px-4 text-center text-sm leading-relaxed text-neutral-500 sm:text-base">Review your selected items below before proceeding to checkout make sure everything looks good</p>

                </div>
                <div className="mt-10 flex flex-col gap-10 lg:mt-15 lg:flex-row lg:gap-8">
                    <div className="flex min-w-0 flex-1 flex-col gap-8">
                        {cartItem.map(item=>(
                            <div className="flex flex-col gap-4 sm:h-50 sm:flex-row">
                                <div className="flex aspect-square w-full items-center justify-center rounded-md bg-gray-100 sm:h-full sm:w-auto">
                                    <img src={item.image} className="h-4/5 w-4/5 object-contain"></img>
                                </div>
                                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1">
                                    <div className="flex justify-between gap-2">
                                        <p>{item.title}</p>
                                        <p>${item.price}</p>
                                    </div>
                                    
                                    <p>{item.description}</p>
                                    
                                    <div>
                                        <button>-</button>
                                        <p>{}</p>
                                        <button>+</button>
                                    </div>
                                </div>
                            </div>
                            
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
export default Cart