import { useEffect, useState } from "react";
import LoadMore from "../Components/LoadMore"
import SearchItem from "../Components/SearchItem"
export default function ProductPage(){
    const [searchitem,setSearchItem] = useState("");
    return(
       <div style={{padding:"20px"}}>
        <SearchItem searchitem={searchitem} setSearchItem={setSearchItem}/>
        <LoadMore searchItem={searchitem}/>
       </div>
    )
}