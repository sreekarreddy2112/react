export const Logins=()=>{
    return(
        <>
        <center>
        <div className="container mt-3">
            <div className="row">
                <h1 className="mb-3"> Login Form</h1>
            </div>
            <form action="">
                <div className="col-7">
                    <label htmlFor="">Username:</label>
                    <input type="text" className="form-control"/>
                </div>
                <div className="col-7">
                    <label htmlFor="">Password:</label>
                    <input type="password" className="form-control"/>
                </div>
                <button className="btn btn-success mt-3">Submit</button>
            </form>
            
        </div>
        </center>
        </>
    )
}