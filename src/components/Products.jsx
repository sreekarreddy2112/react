import { useEffect, useState } from "react";
import Loading from "./Loadingspinner";

function Product(){
    const[data,setdata]=useState([]);
    useEffect(()=>{
        fetch('https://dummyjson.com/recipes')
        .then(res=>res.json())
        .then(response=>{setdata(response.recipes)})
    },[])
    return(
        <>
        {data.length>0?
            <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"5px"}}>{data.map((e,index)=><img key={index} style={{width:"250px",margin:"10px"}} src={e.image}/>)}</div>
            :<div style={{display:"flex",justifyContent:"center"}}><Loading/></div>
        }
        </>
    )
}
export default Product;