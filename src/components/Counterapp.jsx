// import { useState } from "react";

// function Counter(){
//     const[count,setcount]=useState(0)
//     const sree=()=>{
//         setcount(count+1)
//     }
//     const red=()=>{
//         setcount(count-1)
//     }
//     return(
//         <div style={{display:"flex",justifyContent:"center",gap:"10px",marginTop:"20px"}}>
//             <button className="btn btn-danger" onClick={red}>DECREMENT</button>
//             <h1 style={{color:`${count>=0 ?count==0?'black':'green':'red'}`}}>{count}</h1>
//             <button className="btn btn-success" onClick={sree}>INCREMENT</button>
//         </div>
//     )
    
// }
// export default Counter;
import { useState } from "react";

function Counter(){
    const [count,setcount]=useState(0)
    const inc=()=>{
        setcount(count+1)
    }
    const dec=()=>{
        setcount(count-1)
    }
    return(
        <div style={{display:'flex',justifyContent:"center",gap:"10px",marginTop:"20px"}}>
        <button className="btn btn-warning" onClick={dec}>Decrement</button>
        <h1 style={{color:`${count>=0 ?count==0?'black':'green':'red'}`}}>{count}</h1>
        <button className="btn btn-primary" onClick={inc}>Increment</button>
        </div>
    )
}
export default Counter;