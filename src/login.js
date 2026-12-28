import { useState } from "react"
import "./login.css"



function LoginForm(){
    
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();

        
        console.log("Username:", email);
        console.log("Password:", password);
    };
    return(
        <div className="login-container">
   
            <form onSubmit={handleSubmit}>
                <div className="title">
                    <h1>Login</h1>
                </div>
               
            <div className="namefield">
                <label>Username</label>
                <input type="text" 
                placeholder="Enter Your Username, email or Phone Number"
                value={email}
                onChange={(e)=> setEmail(e.target.value)}/>
            </div>
            <div className="passfield">
                <label>Password</label>
                <input type="password" 
                placeholder="Enter Your Password"
                value={password}
                onChange={(e)=> setPassword(e.target.value) 
                }/>
                <div className="forgetPass">
                    <a  href="/register">Forget Password</a>
                </div>
            </div>
            <div className="submit_btn">
                <button  type="submit">Login</button>
            </div>
            <div className="register">
                <p>Don't have an account yet? 
                    <span><a  href="/register"> Sign up</a></span>
                </p>
            </div>
            </form>
        </div>
    )
}

export default LoginForm;