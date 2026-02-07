import {  FaFilm } from "react-icons/fa";

function Navbar() {
  return (
    <div className="bg-gray-800 text-gray-50 text-2xl flex items-center font-semibold py-4 px-6">
       <FaFilm className="mx-2 text-3xl text-red-600"/> Movie <span className="text-red-600 px-2">Review</span> App
    </div>
  );
}

export default Navbar;