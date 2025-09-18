import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !product.name ||
      !product.price ||
      !product.image ||
      !product.description ||
      !product.category
    ) {
      alert("Fill all the fields!");
      return;
    }

    axios
      .post("http://localhost:3000/products", product)
      .then(() => {
        alert("Product added!");
        setProduct({
          name: "",
          price: "",
          category: "",
          image: "",
          description: "",
        });
      })
      .catch();
  };

  return (
    <>
      <div className="min-h-screen flex bg-gradient-to-br from-gray-100 to-gray-300 items-center justify-center p-6">
        <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8">
          <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
            Add New Product
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Enter product name"
              name="name"
              value={product.name}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              type="number"
              placeholder="Enter product price"
              name="price"
              value={product.price}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              type="text"
              placeholder="Enter category"
              name="category"
              value={product.category}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              type="text"
              placeholder="Enter image link"
              name="image"
              value={product.image}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <textarea
              placeholder="Enter full description"
              name="description"
              value={product.description}
              onChange={handleChange}
              rows="4"
              className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full cursor-pointer bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 active:scale-95 transition-transform duration-200"
            >
              ➕ Add Product
            </button>

            <Link
              to={"/"}
              className="w-full bg-yellow-500 text-white py-3 rounded-lg text-lg font-semibold hover:bg-yellow-600 active:scale-95 transition-transform duration-200 text-center block"
            >
              ⬅ Back to Home
            </Link>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProduct;
