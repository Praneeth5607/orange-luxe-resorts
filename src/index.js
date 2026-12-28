import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
// import LoginForm from './login';
// import RegisterForm from './register';
// import Navbar from './navbar';
import { BrowserRouter } from 'react-router-dom';
import App from './App';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

<BrowserRouter  basename={process.env.PUBLIC_URL}>
      {/* <LoginForm />
      <RegisterForm/> */}
    {/* <Navbar/> */}
    <App/>
</BrowserRouter>


);


reportWebVitals();
