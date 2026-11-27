const Nero = () =>{
    return(
        <main className="main">
            <div className="hero-contant">
                <h1>YOUR  FEET <br/> DESERVE <br/>THE  BEST</h1>
                <p className="pera">YOUR FEET DESERVE THE BEST AND WE'RE HERE TO<br/>
                    HELP YOU WITH OUR CHOES.YOUR FEET DESERVE <br/>
                    THE BEST AND WE'RE HERE TO HELP YOU WITH OUR<br/>
                    CHOES.
                 </p>
                 <div className="button-div">
                    <button className="shop-btn">Shop Now</button>
                    <button>Category</button>
                 </div>
                 <p className="pera-2">Also Available on</p>
                 <div>
                    <a href="https://www.flipkart.com/"><img src="/images/flipkart-img.jpeg" width={50}  height={50} alt="" /></a>
                    <a href="https://www.amazon.in/"><img src="/images/amazon-img.jpg" width={45}  height={50} alt="" /></a>
                 </div>
            </div>
            <div className="hero-img"><img src="/images/hero-image.png" alt="" /></div>
        </main>
    )
}
 
export default Nero;