import React, { useState } from "react";
import { Link, useNavigate, useLoaderData } from "react-router";
import { GiFastBackwardButton } from "react-icons/gi";
import Swal from "sweetalert2";

const EditUser = () => {
  const data = useLoaderData();
  const navigate = useNavigate();

  const [name, setName] = useState(data.name || "");
  const [email, setEmail] = useState(data.email || "");
  const [gender, setGender] = useState(data.gender || "male");
  const [status, setStatus] = useState(data.status || "active");

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedUser = { name, email, gender, status };

    fetch(
      `https://user-management-server-eight-iota.vercel.app/users/${data._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedUser),
      }
    )
      .then((res) => res.json())
      .then((result) => {
        if (result.modifiedCount > 0) {
          Swal.fire({
            title: "User Updated Successfully!",
            icon: "success",
          });
          navigate("/"); // redirect to home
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
          <h2 className="text-3xl font-semibold text-center my-4">Edit User</h2>
          <p className="text-gray-500 text-center">
            Update the user information below
          </p>

          <form className="mt-6 w-full" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-4">
              <label className="block text-gray-700">Name</label>
              <input
                className="w-full px-3 py-2 border border-gray-300 rounded"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                required
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-700">Email</label>
              <input
                className="w-full px-3 py-2 border border-gray-300 rounded"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                required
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
                  checked={gender === "male"}
                  onChange={() => setGender("male")}
                  className="peer"
                />
                <span className="peer-checked:text-black">Male</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={gender === "female"}
                  onChange={() => setGender("female")}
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
                  checked={status === "active"}
                  onChange={() => setStatus("active")}
                  className="peer"
                />
                <span className="peer-checked:text-black">Active</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="inactive"
                  checked={status === "inactive"}
                  onChange={() => setStatus("inactive")}
                  className="peer"
                />
                <span className="peer-checked:text-black">Inactive</span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="mt-5">
              <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditUser;
