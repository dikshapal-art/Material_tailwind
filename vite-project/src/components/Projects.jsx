import { projectdata } from "./projectdata"


const Projects = () => {
    return(
        <>
        <div className="p-5">
        <div className=" p-4 w-full sm:w-4/5 md:w-3/5 lg:w-3/5 mx-auto ">
            <h1 className="text-center text-4xl md:text-4xl font-bold py-3">My Projects</h1>
            <p className="text-center text-lg md:text-1xl font-normal py-5 text-gray-600">
            Whether you have a mobile app idea that needs to come to life or a website that requires a facelift, I'm here to turn your digital dreams into reality.
            </p>
        </div>
        <div className="flex justify-center">
        <div className="grid grid-cols-1 w-full max-w-[1300px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-8 p-2">
            {projectdata.map((skill, index) => (
                
            <div
                key={index}
                className=" text-start rounded  font-semibold text-lg " >
                <div className="flex justify-center">
                <div className="flex  mb-2  p-3  text-white text-2xl ">
                    <img src={skill.pic} alt="" />
                </div>
                </div>
                <h1 className="text-xl font-bold mb-3">{skill.head}</h1>
                <p className="text-base text-gray-400">{skill.desc}</p>
                <button className="bg-black text-white font-semibold px-5 py-2 rounded-md text-base mt-3">SEE DETAILS</button>
            </div>
            ))}
        </div>
        </div>
        </div>
        </>
    )
}
export default Projects;