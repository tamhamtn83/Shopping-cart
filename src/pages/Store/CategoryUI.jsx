import { Link } from "react-router";


function CategoryUI({searchParams,setSearchParams}) {
  

 const CATEGORIES = [
  {label:'All', value:null},
  {label:'Electronics', value:"electronics"},
  {label:'Jewelery', value:'jewelery'},
  {label:`Men`, value: `men's clothing`},
  {label:`Women`, value: `women's clothing`},
 ]
 const currentCategory = searchParams.get("category")


  return (
    <>
      {CATEGORIES.map(cat=>{
        const isActive = currentCategory === cat.value;
        const toUrl = cat.value? `/store?category=${encodeURIComponent(cat.value)}`
        :`/store`
        return(
          <Link to={toUrl} key={cat.label}
          className={`cursor-pointer w-28 border-solid border-2 border-slate-500 rounded-full p-2 text-center
      hover:bg-black hover:text-white hover:border-black ${isActive&& `bg-black text-white`}` } 
          >{cat.label}</Link>
        )
      })}
    </>
  );
}
export default CategoryUI;