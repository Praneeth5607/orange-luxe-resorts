import { Routes, Route } from 'react-router-dom';

import Navbar from './navbar';
import Login from './login';
import Register from './register';
import Home from './home';
import './App.css'
import Footer from './footer';
import About from './about'
import Contact from './contact';
import Gallery from './gallery';
import Book from './book_now';
// function Gallery(){
//     return <h1>Gallery Component</h1>
// }

// function Book(){
//     return <h1>Book Component</h1>
// }

function App(){
    return(
        <Routes>

            <Route path="/" element={
                <>
                    <Navbar />
                    <div className="content">
                        <Home />
                    <Footer/>
                    </div>
                </>
            }/>

            <Route path="/about" element={
                <>
                    <Navbar />
                    <div className="content">
                        <About />
                        <Footer/>
                    </div>
                </>
            }/>

            <Route path="/gallery" element={
                <>
                    <Navbar />
                    <div className="content">
                        <Gallery />
                        <Footer/>
                    </div>
                </>
            }/>

            <Route path="/book" element={
                <>
                    <Navbar />
                    <div className="content">
                        <Book />
                        <Footer/>
                    </div>
                </>
            }/>

            <Route path="/contact" element={
                <>
                    <Navbar />
                    <div className="content">
                        <Contact />
                        <Footer/>
                    </div>
                </>
            }/>

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

        </Routes>
    )
}

export default App;