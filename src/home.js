import { Link } from 'react-router-dom';
import coverpage from'./assets/images/coverpage.jpeg'
import './home.css'
import Why from './Why';
import Contact from './contact';



function Home(){
    return(
       <>
        <div className="home-container">
            <img src={coverpage} alt='coverpage'/>
        

        <section className='home-content'>
            <div className='heading'>
                <h1>Find Your Bliss</h1>
            </div>
            <div className='caption'>
                <p>Your Perfect Vacation Awaits</p>
            </div>
            <div className='explore-btn'>
                <Link to='/about'><button>Explore More</button></Link>
            </div>
        </section>
        </div>
        <section className='home-about'>
            
            <div className='home-l'>
                <h1>About Us</h1>
                <h4>Our Story</h4>
            </div>
            <div className='home-r'>
                <div className='about-story'>
                    <p>GH Getaway is your destination for premium vacation rentals designed to offer the ultimate comfort and relaxation. Our properties are carefully selected to provide a home away from home experience in picturesque settings. We are dedicated to ensuring that every guest enjoys a memorable and stress-free stay.</p>
                </div>
                <button>Learn More</button>
            </div>
        </section>
        <Why/>
        <Contact />

       </>

        
    )
}

export default Home;