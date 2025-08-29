import { BsFileBarGraph } from "react-icons/bs";
import { LiaPuzzlePieceSolid } from "react-icons/lia";
import { HiCursorClick } from "react-icons/hi";

const Resume = ()=>{
    return (
        <>
       <div className="flex flex-col md:flex-row gap-6 p-6 justify-center items-center">
  {/* Main Wrapper for Content */}
  <div className="flex flex-col md:flex-row gap-6 max-w-6xl w-full">
    
    {/* Left Section: Resume Intro */}
    <div className="text-gray-700 p-6 rounded-md flex-1 bg-white shadow-md">
      <h1 className="text-2xl font-bold mb-2">My Resume</h1>
      <p>
        Highly skilled and creative Web Developer with 5+ years of experience in crafting visually stunning
        and functionally robust websites and web applications.
      </p>
    </div>

    {/* Right Section: Certifications / Education */}
    <div className="text-gray-700 p-6 rounded-md flex-1 bg-white shadow-md">
      <div className="space-y-4">

        <div className="flex items-start gap-4">
          <BsFileBarGraph className="text-4xl bg-black text-white p-2 rounded-xl" />
          <h3 className="text-lg font-medium">Bachelor of Science in Computer Science</h3>
        </div>

        <div className="flex items-start gap-4">
          <LiaPuzzlePieceSolid className="text-4xl bg-black text-white p-2 rounded-xl" />
          <h3 className="text-lg font-medium">Certified Web Developer</h3>
        </div>

        <div className="flex items-start gap-4">
          <HiCursorClick className="text-4xl bg-black text-white p-2 rounded-xl" />
          <h3 className="text-lg font-medium">Frontend Framework Proficiency Certification</h3>
        </div>

      </div>
    </div>
  </div>
</div>


        </>
    )
}

export default Resume;