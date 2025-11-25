import React, { useState } from "react";
import { FaUser, FaUserEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useLoaderData } from "react-router";
import { Link } from "react-router";
import Swal from "sweetalert2";

const Home = () => {
  const people = useLoaderData();
  console.log(people);
  const [users, setUsers] = useState(people);

  const handleDelete = (id) => {
    fetch(`https://user-management-server-eight-iota.vercel.app/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.deletedCount > 0) {
          setUsers(users.filter((u) => u._id !== id));

          Swal.fire({
            title: "User Deleted Successfully!",
            icon: "success",
          });
        }
      });
  };

  return (
    <div className="max-w-[70%] mx-auto mt-10">
      <Link
        className="btn btn-outline text-blue-600 shadow mb-[5%] md:mt-[10%]"
        to={"addUser"}
      >
        New User <FaUser />
      </Link>

      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr className="bg-gray-800 text-white font-bold">
              <th>No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Status</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => {
              const { _id, name, email, gender, status, id } = user;
              return (
                <tr key={user._id}>
                  <th>{index + 1}</th>
                  <td>{name}</td>
                  <td>{email}</td>
                  <td>{gender}</td>

                  <td>
                    {status === "active" ? (
                      <span className="text-green-600 font-semibold">
                        Active
                      </span>
                    ) : (
                      <span className="text-red-600 font-semibold">
                        Inactive
                      </span>
                    )}
                  </td>

                  <td>
                    <Link to={`editUser/${_id}`}>
                      <FaUserEdit size={20} className="cursor-pointer" />
                    </Link>
                  </td>

                  <td>
                    <button onClick={() => handleDelete(_id)}>
                      <MdDelete
                        size={20}
                        className="cursor-pointer text-red-600"
                      />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
