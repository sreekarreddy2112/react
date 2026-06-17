export const Design=()=>{
    let image =" ";
    let internal={
        head:{
            color:"red",
            backgroundcolor:"blue",
            padding:"15px"
        }
    };
    return(
        // <>
        // <center>
        // <h1 className="mb-4">this multimedia and styling</h1>
        // <img src="" alt="" height={280}/>
        // <img src={image} alt="" height={280}/>
        // <img src="" alt="" height={280}/>
        // <img src="" alt="">
        // </center>
        <>
        <center>
        <h2 style={{color:"red",backgroundcolor:"blue",padding:"15px"}}>inline</h2>
        <h2 style={internal.head}>Internal</h2>
        <h2 className="heading">External</h2>
        </center>
        </>
    );
};