
import './contact.css';
import whyImg4 from './assets/images/why_img4.png';

function Contact() {
    return (
        <div className="contact-container">

            <h1>Get in Touch</h1>

            <p>
                Reach out to us for any inquiries or bookings.
                We are here to assist you in planning your perfect getaway.
            </p>

            
            <div className="form">

                <div className="form1">

                    <div className="namefield3">
                        <label>First name *</label>
                        <input type="text" required />
                    </div>

                    <div className="lastnamefield">
                        <label>Last name *</label>
                        <input type="text" required />
                    </div>

                </div>

                <div className="form2">
                    <label>Email *</label>
                    <input type="email" required />
                </div>

                <div className="form3">
                    <label>Write a message</label>
                    <textarea></textarea>
                </div>

                <button className="submit-btn">
                    Submit
                </button>

            </div>
            <div className="contact-image">
                <img src={whyImg4} alt="Contact" />
            </div>

        </div>
    );
}

export default Contact;
