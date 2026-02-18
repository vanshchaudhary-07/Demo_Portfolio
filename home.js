import Typing from "./typing";


export default function Home(){
    return(
    <section>
        <div className="  flex flex-col justify-center items-center md:flex-row gap-25 mt-15 md:mt-20 mx-2.5">
            <div className="text-center sm:text-left">
                <h1 className=" text-7xl font-bold mt-30a mb-7"  >Hi, I'm Vansh</h1>
                <h2 className=" text-4xl font-semibold"><Typing></Typing></h2>
                <div className="pb-7 text-2xl"></div>
                <p>I create beutiful, function, and user-centerd digital experiences. With</p> 
                <p>2+ years of experiences in web Development, I bring ideas to life through</p>
                <p>clean code and thoughtful design</p>
                <div className="text-center sm:text-left">
                <div className="flex pt-7 pb-7 gap-4 justify-center sm:justify-normal">
                    <p><i className="fa-solid fa-location-dot"></i>Based In INdia</p>
                    <p><i className="fa-solid fa-briefcase"></i>Available Now</p>
                </div>
                <div className="flex gap-8 pb-7 justify-center sm:justify-normal">
                    <button className="border-2 rounded-md p-1.5 transition-all duration-600 hover:scale-110 hover:-translate-y-2 hover:bg-black hover:text-white"><i className="fa-solid fa-arrow-right"></i>Hire Me</button>
                    <button className=" border-2 rounded-md p-1.5" ><i className="fa-solid fa-download"></i>Download CV</button>
                </div>
                </div>
                <div>
                    <hr></hr>
                </div>
                <div className=" flex pt-7 gap-5 justify-center items-center sm:justify-normal" >
                    <p className="font-bold sm:font-normal">Follow Me:</p>
                    <ul className=" flex gap-5 text-3xl sm:text-2xl ">
                        <li><a href="#"><i className="fa-brands fa-github transition-all  duration-500 hover:bg-black hover:text-white hover:-translate-y-1 rounded-full"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-discord transition-all  duration-500 hover:bg-white hover:text-blue-800 hover:-translate-y-1"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-linkedin transition-all  duration-500 hover:bg-white hover:text-blue-600 hover:-translate-y-1"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-instagram transition-all  duration-500 hover:bg-white hover:text-pink-500 hover:-translate-y-1"></i></a></li>
                    </ul>
                </div>
            </div>
           
                <img className="hidden md:block  max-h-100 min-h-60 min-w-60 "src="https://stalwart-baklava-8ed433.netlify.app/images/img2.jpg" alt="profile pic"/>
        </div>
    </section>
)
}