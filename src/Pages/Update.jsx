import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const Update = () => {
  let { id } = useParams();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:3000/products/" + id)
      .then((res) => setValues(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put("http://localhost:3000/products/" + id, values)
      .then(() => {
        alert("Employee Updated Successfully!");
        navigate("/products");
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
        <div className="min-h-screen flex bg-gradient-to-br from-gray-100 to-gray-300 items-center justify-center p-6">
                <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8">
                  <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
                    Update Product
                  </h2>
        
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <input
                      type="text"
                      placeholder="Enter product name"
                      name="name"
                      value={values.name}
                       onChange={(e) => setValues({ ...values, name: e.target.value })}
                      className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
                    />
        
                    <input
                      type="number"
                      placeholder="Enter product price"
                      name="price"
                      value={values.price}
                       onChange={(e) => setValues({ ...values, price: e.target.value })}
                      className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
                    />
        
                    <input
                      type="text"
                      placeholder="Enter category"
                      name="category"
                      value={values.category}
                      onChange={(e) => setValues({ ...values, category: e.target.value })}
                      className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
                    />
        
                    <input
                      type="text"
                      placeholder="Enter image link"
                      name="image"
                      value={values.image}
                      onChange={(e) => setValues({ ...values, image: e.target.value })}
                      className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
                    />
        
                    <textarea
                      placeholder="Enter full description"
                      name="description"
                      value={values.description}
                       onChange={(e) => setValues({ ...values, description: e.target.value })}
                      rows="4"
                      className="border border-gray-300 p-3 rounded-lg text-lg focus:ring-2 focus:ring-blue-400 outline-none"
                    ></textarea>
        
                    <button
                      type="submit"
                      className="w-full cursor-pointer bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 active:scale-95 transition-transform duration-200"
                    >
                      Update
                    </button>
        
                    <Link
                      to={"/"}
                      className="w-full cursor-pointer bg-yellow-500 text-white py-3 rounded-lg text-lg font-semibold hover:bg-yellow-600 active:scale-95 transition-transform duration-200 text-center block"
                    >
                      ⬅ Back to Home
                    </Link>
                  </form>
                </div>
              </div>
    
    </>
  );
};

export default Update;
