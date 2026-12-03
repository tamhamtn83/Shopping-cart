import { Children } from "react"
import App from "../App.jsx"
import Home from "../pages/Home/Home.jsx"
import Store from "../pages/Store/Store.jsx"
import Cart from "../pages/Cart/Cart.jsx"
const routes = [
    {
        path:"/",
        element: <App/>,
        children: [
            {index: true, element:<Home />},
            {path:"/store", element:<Store/>},
            {path:"/cart", element:<Cart/>},
            
        ]
    },
    

]
export default routes