export const Card=()=>{
    let image="https://i1-e.pinimg.com/736x/93/ee/20/93ee20287f13f86937f425ac053b7a21.jpg"
    let image1="https://i.pinimg.com/736x/52/41/31/52413159c7f291bbc186422481b3ac50.jpg"
    let image2="https://i1-e.pinimg.com/1200x/61/42/ea/6142ea71cd71f5effee59dfd3b0b5240.jpg"
    return(
        <>
        <center>
        <div style={{display:'flex',padding:'20px',gap:"20px"}}>
        <div className="card" style={{ width: '18rem' }}>
  <img src={image} className="card-img-top" alt="..." height={280}/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>
<div className="card" style={{ width: '18rem' }}>
  <img src={image1} className="card-img-top" alt="..." height={280}/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>
<div className="card" style={{ width: '18rem' }}>
  <img src={image2} className="card-img-top" alt="..." height={280}/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>
</div>

        </center>
        </>
    );
}