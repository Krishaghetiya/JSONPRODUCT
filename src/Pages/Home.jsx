import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-400">
      <div className="flex gap-10">
        <Link
         to={"/add"}
         className="bg-blue-600 px-8 py-4 text-white text-xl font-bold rounded-xl shadow-2xl hover:bg-blue-800  hover:scale-110 transition-transform  text-center">
          <i class="fa-solid fa-plus"></i> Add Product
        </Link>
        
        <Link to={"/products"}
         className="bg-green-500 px-8 py-4 text-white text-xl font-bold rounded-xl shadow-2xl hover:bg-green-800  hover:scale-110 transition-transform  text-center">
            <i class="fa-solid fa-cart-shopping"></i>Show Product
        </Link>
      </div>
    </div>
  );
};

export default Home;
