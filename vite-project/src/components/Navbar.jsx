import { RiPagesFill } from "react-icons/ri";
import { MdAccountCircle } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";

const Navbar = () => {
  return (
    <nav className="bg-white shadow ">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8 " >
        <div className="relative flex h-16 items-center justify-between">
          {/* Left Logo */}
          <div className="flex items-center flex-shrink-0">
            <h1 className="text-black font-bold text-lg">Material Tailwind</h1>
          </div>

          {/* Center Tabs (visible only on large screens) */}
          <div className="hidden sm:flex sm:items-center sm:justify-center flex-1">
            <div className="flex space-x-6 items-center">
              <RiPagesFill className="text-xl" />
              <a href="#" className="text-sm font-medium text-black hover:text-black hover:bg-gray-300 px-3 py-2 rounded-md">
                Pages
              </a>
              <MdAccountCircle className="text-xl" />
              <a href="#" className="text-sm font-medium text-black hover:text-black hover:bg-gray-300 px-3 py-2 rounded-md">
                Account
              </a>
              <IoDocuments className="text-xl" />
              <a href="#" className="text-sm font-medium text-black hover:text-black hover:bg-gray-300 px-3 py-2 rounded-md">
                Docs
              </a>
            </div>
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center space-x-2">
            {/* Sign In / Blocks */}
            <button className="text-sm font-medium py-2 px-3 hover:bg-gray-300 rounded-md">
              Sign in
            </button>
            <button className="text-sm font-medium py-2 px-3 bg-black text-white rounded-md">
              Blocks
            </button>

            {/* Mobile Menu Button */}
            <div className="sm:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-white hover:bg-gray-700"
                aria-controls="mobile-menu"
                aria-expanded="false"
              >
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="sm:hidden" id="mobile-menu">
        <div className="space-y-1 px-2 pt-2 pb-3">
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-700 hover:text-white"
          >
            Pages
          </a>
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-700 hover:text-white"
          >
            Account
          </a>
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-700 hover:text-white"
          >
            Docs
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
