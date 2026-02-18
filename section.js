

export default function About(){
    return(
    <section>
        <div className="  flex flex-col md:flex-row justify-center items-center gap-15 mt-15 mx-3">
            <div className=" text-center md:text-left">
                <h3 className="my-2 text-red-500 font-extrabold">ABOUT ME</h3>
                <hr className="w-22 border-t-4 border-red-500 mb-4 mt-2 mx-auto md:mx-0"></hr>
                <div className="my-3 text-3xl font-bold inline-block">
                    <h1>BUILDING MEANINGFUL</h1>
                    <h1>DIGITAL EXPERIENCES</h1>
                    <hr className=" mt-3 "/>
                </div>
                <div className=" text-sm my-8 text-center md:text-left">
                    <p>
                        I'm a creative front-end developer passionate about building modern and responsive web experiences.</p>
                        <p>My journey began with a love for design and evolved into a deep curiosity for how the web works —
                        combining 
                        </p>
                        <p>logic with creativity to bring ideas to life.
                    </p>
                    <p className="mt-8">
                        When I'm not coding, I enjoy learning new technologies, improving my projects,</p>
                        <p>and exploring better ways to make the web faster and more engaging.</p>
                        <p>I believe in continuous learning, attention to detail, and the power of clean, meaningful design
                    </p>
                </div>
                <h2 className="text-2xl font-bold mb-4">WHAT DRIVES ME</h2>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="p-3 inline border-2 rounded-2xl transition-all duration-600 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:scale-110 hover:border-red-400 hover:bg-orange-50">
                        <h1 className="text-lg font-semibold "><i className="fa-solid fa-code"></i> Languages</h1>
                        <p className="text-sm">C++,HTML,CSS,JS,TypeScript,React</p>
                    </div>
                    <div className="p-3 border-2 rounded-2xl transition-all duration-600 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:scale-110 hover:border-red-400 hover:bg-orange-50">
                        <h1 className="text-lg font-semibold"><i className="fa-solid fa-graduation-cap"></i> Education</h1>
                        <p className="text-sm">B.TECH in Computer Science</p>
                    </div>
                    <div className="p-3 border-2 rounded-2xl transition-all duration-600 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:scale-110 hover:border-red-400 hover:bg-orange-50">
                        <h1 className="text-lg font-semibold"><i className="fa-solid fa-folder-open"></i> Project</h1>
                        <p className="text-sm">USTHB in Computer Science</p>
                    </div>
                </div>
            </div>
            <div className="img_about md:self-end">
                <img className=" max-h-100 min-h-60 min-w-60 border rounded-2xl " src="https://stalwart-baklava-8ed433.netlify.app/images/img.jpg" alt="about_photo"/>
            </div>
        </div>
    </section>
)
}
// export default function About() {
//     return (
//         <section className="min-h-screen flex justify-center items-center px-6 sm:px-10 md:px-16 lg:px-24 mt-48">
//             <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full max-w-6xl">

//                 <div className="flex-1 text-center lg:text-left">
//                     <h3 className="my-2 text-red-800 font-semibold text-sm sm:text-base">ABOUT ME</h3>

//                     <div className="my-3 text-2xl sm:text-3xl font-bold inline-block">
//                         <h1>BUILDING MEANINGFUL</h1>
//                         <h1>DIGITAL EXPERIENCES</h1>
//                         <hr className="mt-3 border-gray-400 w-1/2 mx-auto lg:mx-0" />
//                     </div>

//                     <div className="text-xs sm:text-sm md:text-base my-8 leading-relaxed text-gray-700 space-y-2">
//                         <p>I'm a creative front-end developer passionate about building modern and responsive web experiences.</p>
//                         <p>My journey began with a love for design and evolved into a deep curiosity for how the web works — combining logic with creativity to bring ideas to life.</p>
//                         <p>When I'm not coding, I enjoy learning new technologies, improving my projects, and exploring better ways to make the web faster and more engaging.</p>
//                         <p>I believe in continuous learning, attention to detail, and the power of clean, meaningful design.</p>
//                     </div>

//                     <h2 className="text-xl sm:text-2xl font-bold mb-4">WHAT DRIVES ME</h2>

//                     <div className="flex flex-wrap justify-center lg:justify-start gap-4">
//                         <div className="p-4 border-2 rounded-2xl transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:scale-105 hover:border-red-400 hover:bg-orange-50 w-64">
//                             <h1 className="text-lg font-semibold mb-1"><i className="fa-solid fa-code"></i> Languages</h1>
//                             <p className="text-sm text-gray-600">C++, HTML, CSS, JS, TypeScript, React</p>
//                         </div>

//                         <div className="p-4 border-2 rounded-2xl transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:scale-105 hover:border-red-400 hover:bg-orange-50 w-64">
//                             <h1 className="text-lg font-semibold mb-1"><i className="fa-solid fa-graduation-cap"></i> Education</h1>
//                             <p className="text-sm text-gray-600">B.Tech in Computer Science</p>
//                         </div>

//                         <div className="p-4 border-2 rounded-2xl transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:scale-105 hover:border-red-400 hover:bg-orange-50 w-64">
//                             <h1 className="text-lg font-semibold mb-1"><i className="fa-solid fa-folder-open"></i> Projects</h1>
//                             <p className="text-sm text-gray-600">Built multiple full-stack and front-end apps</p>
//                         </div>
//                     </div>
//                 </div>

              
//                 <div className="flex justify-center items-center flex-1">
//                     <img
//                         className="w-60 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px] object-cover rounded-2xl border shadow-[0_0_15px_rgba(0,0,0,0.2)]"
//                         src="https://stalwart-baklava-8ed433.netlify.app/images/img.jpg"
//                         alt="about_photo"
//                     />
//                 </div>
//             </div>
//         </section>
//     )
// }
