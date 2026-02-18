import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Link, Route } from "react-router";
import Home from "./home"
import About from "./section"
import Project from "./project";
import Skills from "./skills";
import "./index.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
    return (
        <BrowserRouter>

            <nav className="bg-white sticky top-4  z-50 flex justify-between items-center  px-10 py-3 w-full md:max-w-[45vw]  mx-auto rounded-3xl shadow-[0_0_10px_rgba(0,0,0,0.3)]  ">
                <Link to="/" className="  px-3 py-2 font-bold transition-all duration-500 hover:bg-black hover:text-white rounded-2xl "><i className="fa-regular fa-house "></i>
                    Home</Link>
                <Link to="/About" className=" px-3 py-2 font-bold transition-all duration-500 hover:bg-black hover:text-white rounded-2xl "><i className="fa-regular fa-address-card"></i>
                    About</Link>
                <Link to="/Project" className="  px-3 py-2 font-bold transition-all duration-500 hover:bg-black hover:text-white rounded-2xl "><i className="fa-regular fa-folder-open"></i>
                    Project</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/about" element={<About />}></Route>
                <Route path="/project" element={<Project />}></Route>
            </Routes>
        </BrowserRouter>
    )

}
ReactDOM.createRoot(document.querySelector("body")).render(<App></App>);