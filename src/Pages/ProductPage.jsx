import { useEffect, useState } from "react";
import ProductList from "../Components/ProductList"
import SearchItem from "../Components/SearchItem"
export default function ProductPage(){
    const [searchitem,setSearchItem] = useState("");
    const [products,setProducts] = useState([]);
    const [error,setError]= useState("");
    useEffect(()=>{
        const fetchProducts = async ()=>{
        try{
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();
            setProducts(data);
        }
        catch(error){
            setError(`Loading its take some time...`);
        }
    }; fetchProducts();
    },[]);
    const filteredProducts = products.filter((product)=> 
        product.title.toLowerCase().includes(searchitem.toLowerCase()));
    return(
       <div style={{padding:"20px"}}>
        < SearchItem searchitem={searchitem} setSearchItem={setSearchItem}/>
        <ProductList products={filteredProducts}/>
        {error}
       </div>
    )
}