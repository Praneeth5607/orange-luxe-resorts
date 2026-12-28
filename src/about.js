import './about.css'
import aboutr from './assets/images/aboutr.png';
import aboutl from './assets/images/aboutl.png';

function About(){
    return(
    <div className="about-container">
        <div className="about-l">
            <div className='about-l1'>
                <h1>About</h1>
            <p>GH Getaway offers a unique experience, providing cozy, fully-furnished vacation rentals in serene locations. Our personalized service and local insights guarantee a memorable and stress-free stay, ideal for family gatherings or romantic retreats. Discover the perfect home away from home with us.</p>
            <a href='/contact'>Contact Us</a>
            </div>
            <div className='about-l2'>
                <img src={aboutl} alt='image'/>
            </div>
        </div>
        <div className="about-r">
            <img src={aboutr} alt='image' />
        </div>
    </div>)
}

export default About;