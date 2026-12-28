import './footer.css';

function Footer(){
    return(
        <div className="footer-container">
            <div className="footer-title">
                <h1>ORANGE LUXE</h1>
            </div>
            <div className="footer-des">
                <p>Escape the ordinary and discover a stay designed around comfort, relaxation, and unforgettable experiences.
                Enjoy beautiful surroundings, warm hospitality, and thoughtfully designed spaces for every kind of getaway.
                Relax, reconnect, and create memories that last a lifetime. 
                </p>
            </div>
            <div className="footer-links">
                <a href='https://www.facebook.com' target='_blank' ><i className="fa-brands fa-facebook"></i> </a>
                <a href='https://www.twitter.com' target='_blank'><i className="fa-brands fa-twitter"></i>  </a>
                <a href='https://www.instagram.com' target='_blank'><i className="fa-brands fa-instagram"></i></a>
                <a href='https://www.youtude.com' target='_blank'><i className="fa-brands fa-youtube"></i> </a>
                <a href='https://www.linkedin.com' target='_blank'><i className="fa-brands fa-linkedin"></i></a>     
            </div>
            <div className='last'>
                <p><i className="fa-solid fa-location-dot"></i> 12 Green Valley Road, Saputara, Gujarat 394720</p>
                <p>© 2026 Orange Luxe Hotels & Resorts </p>
            </div>
        </div>
    )
}

export default Footer;