export default function Clipboard() {
    const arr = [{
        img: "https://stalwart-baklava-8ed433.netlify.app/images/Weather%20Forecast%20Dashboard.jpg",
        name: "Weather App", desc: "Responsive app showing real time weather data using API integration",

    }, {
        img: "https://stalwart-baklava-8ed433.netlify.app/images/Weather%20Forecast%20Dashboard.jpg",
        name: "Weather App", desc: "Responsive app showing real time weather data using API integration",

    }, {
        img: "https://stalwart-baklava-8ed433.netlify.app/images/Weather%20Forecast%20Dashboard.jpg",
        name: "Weather App", desc: "Responsive app showing real time weather data using API integration",

    }, {
        img: "https://stalwart-baklava-8ed433.netlify.app/images/Weather%20Forecast%20Dashboard.jpg",
        name: "Weather App", desc: "Responsive app showing real time weather data using API integration",

    }, {
        img: "https://stalwart-baklava-8ed433.netlify.app/images/Weather%20Forecast%20Dashboard.jpg",
        name: "Weather App", desc: "Responsive app showing real time weather data using API integration",

    }]
    return (
        <>
            {arr.map((value,index) => {
                return( <div key={index} className=" w-full sm:w-auto sm:max-w-[35vw] flex flex-col justify-center items-center p-4 text-center shadow-[0_0_10px_rgba(0,0,0,0.3)] 
                rounded-2xl bg-white hover:shadow-[0_0_15px_rgba(0,0,0,0.4)] transition-all duration-600 hover:scale-105">
                    <img className="max-h-60 rounded-lg" src={value.img} alt={value.name} />

                    <h2 className="text-lg font-bold mt-3">{value.name}</h2>
                    <p className="text-xs text-gray-600 mb-3">{value.desc}</p>

                    <div className="flex gap-3">
                        <button className="py-2 px-4 text-sm font-semibold rounded-2xl text-blue-500 border-2 border-blue-500 hover:bg-blue-500 hover:text-white transition">
                            Github
                        </button>
                        <button className="py-2 px-4 text-sm font-semibold rounded-2xl text-green-500 border-2 border-green-500 hover:bg-green-500 hover:text-white transition">
                            Live Demo
                        </button>
                    </div>
                </div>
                );
            })}
        </>
    )
}