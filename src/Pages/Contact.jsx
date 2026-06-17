import { useState } from "react"
import { Logins } from "../Features/Authenticationsss/Logins"
import { Signup } from "../Features/Authenticationsss/Signup"

export const Contact=()=>{
    let [page,setPage]=useState(true)
    
    return(
        <>
        <center>
        <button className="btn btn-primary m-2 mt-3" onClick={()=>setPage(true)}>SignUp</button>
        <button className="btn btn-secondary m-2 mt-3" onClick={()=>setPage(false)}>Login</button>
        </center>
        {page?<Signup/>:<Logins/>}
        </>
    )
}