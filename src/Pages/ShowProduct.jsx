import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ShowProduct = () => {
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/products").then((res) => {
      setProduct(res.data);
    });
  }, []);

  const handleDelete = (id, name) => {
      axios
        .delete(`http://localhost:3000/products/${id}`)
        .then(() => {
          alert("Product deleted successfully!");
          setProduct(product.filter((prod) => prod.id !== id));
        })
        .catch(() => {
          alert("Error while deleting product.");
        });
    
  };

  return (
    <>
      <div className="h-full bg-gradient-to-br from-gray-100 to-gray-300">
        {/* Header */}
        <h2 className="text-5xl font-extrabold mb-10 text-center text-gray-800 pt-16">
          🛍️ Product List
        </h2>

        {/* Back to Home */}
        <div className="flex justify-center mb-10">
          <Link
            to={"/"}
            className="bg-yellow-500 flex items-center gap-2 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 active:scale-95 transition duration-200"
          >
            <i className="fa-solid fa-house"></i> Back to Home
          </Link>
        </div>

        {/* Product Grid */}
        <div className="px-6 pb-12 grid grid-cols-3 gap-8 max-w-7xl mx-auto">
          {product.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition duration-300 flex flex-col h-[700px]"
            >
              {/* Image */}
              <img
                src={p.image}
                alt={p.name}
                className="w-full  object-cover rounded-t-2xl"
              />

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-bold text-2xl text-gray-800">{p.name}</h3>
                  <p className="text-gray-600 mt-2">
                    <span className="font-semibold">Category: </span>
                    {p.category}
                  </p>
                  <p className="text-green-600 font-bold mt-3 text-xl">
                    ₹{p.price}
                  </p>
                  <p className="text-gray-700 mt-3 line-clamp-3">
                    <span className="font-semibold">Description: </span>
                    {p.description}
                  </p>
                </div>

                {/* Buttons aligned at bottom */}
                <div className="flex justify-between mt-6">
                  <Link to={`/Update/${p.id}`}>
                  
                  <button
                    
                    className="flex cursor-pointer items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 active:scale-95 transition duration-200"
                  >
                    ✏️ Update
                  </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id, p.name)}
                    className="flex cursor-pointer items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 active:scale-95 transition duration-200"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ShowProduct;
