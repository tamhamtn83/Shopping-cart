

function Billing({cartItem}){
    let subTotalPrice = 0;
    const deliveryFee = 125
    for(let i=0; i<cartItem.length; i++){
        subTotalPrice = subTotalPrice + (cartItem[i].price*cartItem[i].quantity)       
    }
   
    return(
        <>
            <div className="flex flex-col gap-3 text-start lg:w-80 lg:flex-none">
                <h3 className="font-bold">Summary</h3>
                <div className="flex justify-between">
                    <p>Subtotal:</p>
                    <p className="font-semibold">${subTotalPrice}</p>
                </div>
                <div className="flex justify-between ga-4">
                    <p className="min-w-0">Estimated delivery and Handling:</p>
                    <p className="shrink-0 font-semibold">${deliveryFee}</p>
                </div>
                <div className="flex justify-between ga-4">
                    <p className="font-bold">Total</p>
                    <p className="font-bold">${subTotalPrice+deliveryFee}</p>
                </div>
                <button className="mt-5 cursor-pointer bg-black text-white px-1 py-2 rounded-full">Checkout</button>
            </div>        
        </>
    )
}
export default Billing;