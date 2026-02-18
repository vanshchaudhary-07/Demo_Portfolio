import Cards from "./cards"

export default function Project(){
    return (
        <div className="mt-15 mx-2.5">
            <div className="flex flex-col justify-center items-center mb-7 text-center ">
                <p className="text-blue-400 font-extrabold">PROJECTS</p>
                <h1 className="text-4xl font-bold">Featured Work</h1>
                <hr className="w-24 border-t-4 border-blue-400 my-4"></hr>
                <p className="mt-3">A showcase of my recent projects demonstrating expertise in full-stack</p>
                <p>development, modern frameworks, and creative problem-solving.</p>
            </div>
            <div className=" flex flex-col md:flex-row items-center flex-wrap justify-center gap-7"><Cards/></div>
        </div>
    )
}