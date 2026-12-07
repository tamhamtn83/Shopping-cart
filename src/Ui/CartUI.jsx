import { Link } from "react-router";

function CartUI({countCartItems}) {
  return (
    <>
      <div className="hover:bg-gray-200 transition-all duration-300 ease items-center p-2 rounded-full">
        <Link
          to="cart"
          className="relative inline-flex items-center justify-center p-1  rounded-lg cursor-pointer"
        >
          <i className="fa-solid  fa-cart-shopping text-2xl hover:bg-gray-200  "></i>
        
        {/* Update number when added to Cart*/}
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-black text-white text-xs font-semibold flex items-center justify-center">
            {countCartItems}
          </span>
        </Link>
      </div>
    </>
  );
}
export default CartUI;
