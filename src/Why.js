import './why.css'
import why_img1 from './assets/images/why_img1.png'
import why_img2 from './assets/images/why_img2.png'
import why_img3 from './assets/images/why_img3.png'
function Why(){
    return(
        <div className="why-container">
            <div className="why-head">
                <h1>Why Choose Us</h1>
                <p>Our Advantages</p>
            </div>
            <div className="why-imgs">
                <div className="why-img">
                    <div className="why-img1">
                        <img src={why_img1} alt='img' />
                    </div>
                    <div className="why-img-des">
                        <span>Exclusivity</span>
                        <p>Use this space to promote your business, its products or its services.</p>
                    </div>
                </div>
                <div className="why-img">
                    <div className="why-img1">
                        <img src={why_img2} alt='img' />
                    </div>
                    <div className="why-img-des">
                        <span>Location</span>
                        <p>Use this space to promote your business, its products or its services.</p>
                    
                    </div>
                </div>
                <div className="why-img">
                    <div className="why-img1">
                        <img src={why_img3} alt='img' />
                    </div>
                    <div className="why-img-des">
                        <span>Hospitality</span>
                        <p>Use this space to promote your business, its products or its services.</p>
                    
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Why;