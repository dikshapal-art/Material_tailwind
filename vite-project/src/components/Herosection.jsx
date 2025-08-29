
const Herosection = () => {
    return (
        <>
       <div className="w-full flex justify-center px-4 py-11">
  <div className="w-full max-w-[1300px] flex flex-col-reverse md:flex-row items-center gap-8">
    
    {/* Text Section */}
    <div className="md:w-1/2 w-full p-4">
      <h1 className="text-3xl md:text-5xl font-semibold text-gray-700">
        Welcome to my Web Development Portfolio!
      </h1>
      <p className="text-lg md:text-lg text-gray-500 py-5 font-normal">
        I'm Lily Smith, a passionate web developer based in the USA. Here, you'll get a glimpse of my journey in the world of web development, where creativity meets functionality.
      </p>
      <form className="flex flex-col sm:flex-row items-start sm:items-center gap-4" action="">
        <div className="flex flex-col ">
          <label htmlFor="email" className="mb-1 text-sm text-gray-600">Your email</label>
          <input
            id="email"
            className="border border-gray-400 w-72 sm:w-80 px-2 py-2 rounded-md"
            type="email"
            placeholder="Enter your email"
          />
        </div>
        <button className="bg-black text-white font-semibold px-5 py-2 mt-6 rounded-md text-base">
          REQUIRE OFFER
        </button>
      </form>
    </div>

    {/* Image Section */}
    <div className="md:w-1/2 w-full flex justify-center p-4">
      <img src="image-7.svg" alt="Portfolio Illustration" className="max-w-full h-auto " />
    </div>

  </div>
</div>

<div className="w-full justify-center flex">
<div className="grid grid-cols-2 w-full max-w-[1300px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-4 ">
  <div className="p-4 text-center rounded"><img src="logo-coinbase.svg" alt="" /></div>
  <div className="p-4 text-center rounded"><img src="logo-spotify.svg" alt="" /></div>
  <div className="p-4 text-center rounded"><img src="logo-pinterest.svg" alt="" /></div>
  <div className="p-4 text-center rounded"><img src="logo-amazon.svg" alt="" /></div>
  <div className=" p-4 text-center rounded"><img src="logo-google.svg" alt="" /></div>
  <div className="p-4 text-center rounded"><img src="logo-netflix.svg" alt="" /></div>
</div>
</div>



        </>
    )
}

export default Herosection;