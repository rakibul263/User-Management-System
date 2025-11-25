import React from "react";
import { Link, useNavigate } from "react-router";
import { GiFastBackwardButton } from "react-icons/gi";
import Swal from "sweetalert2";

const AddUser = () => {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());
    fetch("https://user-management-server-eight-iota.vercel.app/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(userData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          navigate("/");
          e.target.reset();
        }
      });
  };
  return (
    <div>
      {/* Back Link */}
      <div>
        <Link
          className="bnt text-blue-700 flex items-center gap-1 ml-8 mt-5 mb-10 md:ml-[30%]"
          to={"/"}
        >
          <GiFastBackwardButton />
          All User
        </Link>
      </div>

      {/* Form Container */}
      <div className="flex flex-col items-center justify-start min-h-[90vh] pt-[10vh]">
        <div className="w-full max-w-md px-4">
          <h2 className="text-3xl font-semibold text-center my-4">New User</h2>
          <p className="text-gray-500 text-center">
            Use the below form to add a new user
          </p>

          <form className="mt-6 w-full" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-4">
              <label className="block text-gray-700">Name</label>
              <input
                className="w-full px-3 py-2 border border-gray-300 rounded"
                type="text"
                id="name"
                name="name"
                placeholder="Enter name"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-700">Email</label>
              <input
                className="w-full px-3 py-2 border border-gray-300 rounded"
                type="email"
                id="email"
                name="email"
                placeholder="Enter email"
              />
            </div>

            {/* Gender */}
            <div className="text-gray-700 flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-5">
              <h4 className="w-full sm:w-auto">Gender</h4>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  className="peer"
                />
                <span className="peer-checked:text-black">Male</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  className="peer"
                />
                <span className="peer-checked:text-black">Female</span>
              </label>
            </div>

            {/* Status */}
            <div className="text-gray-700 flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-5">
              <h4 className="w-full sm:w-auto">Status</h4>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="active"
                  className="peer"
                />
                <span className="peer-checked:text-black">Active</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="inactive"
                  className="peer"
                />
                <span className="peer-checked:text-black">Inactive</span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="mt-5">
              <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddUser;
