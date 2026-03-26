import ProductPage from "../Pages/ProductPage"
import styles from "../Styles/SearchItem.module.css";
export default function SearchItem({searchitem,setSearchItem}){
    return(
        <input type="text" 
        value={searchitem} 
        onChange={(e)=>{setSearchItem(e.target.value)}} 
        placeholder="Enter search Items..."/>
    )
}