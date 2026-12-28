import { useState } from "react";
import './register.css'
import { useNavigate } from "react-router-dom";

function checkUsername(email) {
    if (email.length === 0) {
        alert("Username is Empty");
        return false;
    }
    return true;
}

function checkPassword(pass) {
    if (pass.length === 0) {
        alert("Password is Empty");
        return false;
    }
    return true;
}

function RegisterForm(){

        const [email,setEmail] = useState("")
        const [email1,setEmail1] = useState("")
        const [password,setPassword] = useState("")
        let [repeatPassword, setRepeatPassword] = useState("");
        const [submitted, setSubmitted] = useState(false);
        const [passwordError, setPasswordError] = useState(false);
        const [passwordMatchError, setPasswordMatchError] = useState(false);   
        
        const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        const navigate = useNavigate();
        const handleSubmit = (e) => {
            e.preventDefault();

            setSubmitted(true);

            let valid = true;

            if(!checkUsername(email)) {
                valid = false;
            }

            if(!checkPassword(password)) {
                valid = false;
            }

            if (!pattern.test(password)) {
                setPasswordError(true);
                valid = false;
            } else {
                setPasswordError(false);
            }
            
    
            if (email1.length === 0 || !email1.includes("@")) {
                valid = false;
            }

            if (password !== repeatPassword) {
                setPasswordMatchError(true);
                valid = false;
            } else {
                setPasswordMatchError(false);
            }
                
            if (valid) {
                console.log("Form completed successfully");
                console.log("Username:", email);
                console.log("Password:", password);

                navigate("/");

                
            }
        };

    return(
        <div className="register-container">
            
            <form onSubmit={handleSubmit}>
                <div className="title">
                    <h1>Register</h1>
                </div>

                <div className="sub_title">
                    <h3>Create your account</h3>
                </div>

                <div className="namefield">
                    <label>Username</label>
                    <input 
                        type="text" 
                        placeholder="Enter Your Username"
                        value={email}
                        onChange={(e)=> setEmail(e.target.value)}
                    />
                </div>

                <div className="namefield">
                    <label>Email</label>
                    <input 
                        type="email" 
                        placeholder="Enter Your Email "
                        value={email1}
                        onChange={(e)=> setEmail1(e.target.value)}
                    />

                    {submitted && (
                        email1.length === 0 ? (
                            <p className="alertEmail">Enter the Email</p>
                        ) : !email1.includes("@") ? (
                            <p className="alertEmail">Email must contain '@'</p>
                        ) : null
                    )}
                </div>

                <div className="passfield">
                    <label>Password</label>
                    <input 
                        type="password" 
                        placeholder="Enter Your Password"
                        value={password}
                        onChange={(e)=> setPassword(e.target.value)}
                    />

                    {passwordError && (
                        <p className="alertEmail1">
                            Password must be 8+ characters with uppercase, lowercase, number & special character.
                        </p>
                    )}
                </div>

                <div className="passfield">
                    <label>Repeat Password</label>
                    <input 
                        type="password" 
                        placeholder="Re-Enter Your Password"
                        value={repeatPassword}
                        onChange={(e)=> setRepeatPassword(e.target.value)}
                    />
                </div>

                {passwordMatchError && (
                    <p className="alertEmail">
                        Passwords do not match
                    </p>
                )}

                <div className="submit_btn">
                    <button type="submit">Submit</button>
                </div>

            </form>
        </div>
    )
}
export default RegisterForm;