import {data} from "./skilldata"


const Skills = () => {
    return (
        <>
        <div className="p-5">
        <div className=" p-4 w-full sm:w-4/5 md:w-3/5 lg:w-3/5 mx-auto ">
            <h2 className="text-center font-semibold text-gray-500">MY SKILLS</h2>
            <h1 className="text-center text-4xl md:text-5xl font-bold py-3">What I do</h1>
            <p className="text-center text-lg md:text-2xl font-normal py-5 text-gray-500">
            I'm not just a developer; I'm a digital dreamweaver. Crafting immersive online
            experiences is not just a job but my calling. Discover below how I can help you.
            </p>
        </div>
        <div className="flex justify-center">
        <div className="grid grid-cols-1 w-full max-w-[1300px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-8 p-4">
            {data.map((skill, index) => (
                
            <div
                key={index}
                className="p-6 text-center rounded bg-gray-50 font-semibold text-lg "
            >
                <div className="flex justify-center">
                <div className="flex  mb-2 w-fit p-3  rounded-full bg-black text-white text-2xl">{skill.icons}</div>
                </div>
                <h1 className="text-xl font-bold mb-3">{skill.heading}</h1>
                <p className="text-base text-gray-400">{skill.desc}</p>
            </div>
            ))}
        </div>
        </div>

        </div>

</>

    )
}

export default Skills