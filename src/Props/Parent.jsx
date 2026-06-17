import { Child } from "./Child";

export const Parent=()=>{
    
    return(
        <>
        <center>
        <div className="card w-75 border-dark border-3 p-5 m-5">
            <h1> this is parent</h1>
            <Child title={data.title} price={data.price}/>
        </div>
        </center>
        
        </>

    );
}