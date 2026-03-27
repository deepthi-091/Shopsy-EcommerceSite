import { useEffect, useState } from "react";
import ProductList from "../Components/ProductList";
export default function LoadMore({searchItem}){
    const [ products,setProducts] = useState([]);
    const [error,seterror] = useState("");
    const [visibleCount,setVisibleCount] = useState(5);
    useEffect(()=>{
        const fetchProducts = async function(){
            try{
                const response = await fetch("https://fakestoreapi.com/products");
                const data = await response.json();
                setProducts(data);
            }
            catch(error){
                seterror("Failed to launch products....")
            }
        }
        fetchProducts();
    },[]);
    const loadMore = ()=>{setVisibleCount((prev)=> prev +5)};
    const visibleproducts = products.slice(0,visibleCount);
    const filteredProducts = visibleproducts.filter((product)=> product.title.toLowerCase().includes(searchItem.toLowerCase()));
    const loadmorebtn = {
        color:"#ffffff",
        border: "none",
        borderRadius: "1em",
        margin: "50",
        cursor: "pointer",
        backgroundColor:"#1eff90",
        padding:"1em"
    }
    return (
        <>  
            {error && <p style={{color:"orange" , margin :"50vh"}}>{error}</p>}
            <ProductList products={filteredProducts} />
            <button  style={loadmorebtn} onClick={loadMore}>LoadMore</button>
        </>
    )
}