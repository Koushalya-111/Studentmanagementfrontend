import React from "react";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

const App = () => {
  const [data, setData] = useState([]);

  const [editId, setEditId] = useState(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  const [formData, setFormdata] = useState({
    name: "",
    surname: "",
    roll: "",
    m_number: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormdata({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD + UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // UPDATE USER
      if (editId) {
        await axios.put(
          `https://studentmanagementbackend-1-boms.onrender.com/updatedUser/${editId}`,
          formData,
        );

        const updatedData = data.map((item) =>
          item._id === editId ? { ...item, ...formData } : item,
        );

        setData(updatedData);

        alert("User Updated Successfully");
        setEditId(null);
      } else if (
        formData.name == "" ||
        formData.m_number == "" ||
        formData.roll == "" ||
        formData.surname == ""
      ) {
        alert("All fields are compulsory");
        return;
      }

      // ADD USER
      else {
        const res = await axios.post(
          "https://studentmanagementbackend-1-boms.onrender.com/newUser",
          formData,
        );

        setData([...data, res.data.user]);

        alert("Data Submitted Successfully");
      }

      // CLEAR FORM
      setFormdata({
        name: "",
        surname: "",
        roll: "",
        m_number: "",
        city: "",
      });
    } catch (error) {
      console.log(error);
      alert("Error!");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://studentmanagementbackend-1-boms.onrender.com/deletedUser/${id}`,
      );

      const deletedUser = data.filter((user) => user._id !== id);

      setData(deletedUser);
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT
  const handleEdit = (item) => {
    setFormdata({
      name: item.name,
      surname: item.surname,
      roll: item.roll,
      m_number: item.m_number,
      city: item.city,
    });

    setEditId(item._id);
  };

  // GET ALL USERS
  useEffect(() => {
    axios
      .get("https://studentmanagementbackend-1-boms.onrender.com/allusers")
      .then((response) => setData(response.data.users))
      .catch((err) => console.log(err));
  }, []);

  // PAGINATION LOGIC
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  const currentRecords = data.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(data.length / recordsPerPage);
  return (
    <>
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl mt-10 font-bold">
          Student Management Project
        </h1>

        <div className="w-full">
          <div className="flex justify-center items-center">
            <form
              onSubmit={handleSubmit}
              className="border-2 w-full sm:w-[80%] md:w-[60%] lg:w-[30%] mt-10 shadow-2xl rounded-xl py-5 px-5 mb-5"
            >
              <h3 className="text-center text-xl lg:text-2xl font-bold text-blue-500 mb-5">
                {editId ? "Update Student" : "Add New Student"}
              </h3>

              <input
                type="text"
                placeholder="Enter name.."
                onChange={handleChange}
                name="name"
                value={formData.name}
                className="border w-full h-12 rounded-xl px-3 outline-none"
              />

              <br />
              <br />

              <input
                type="text"
                placeholder="Enter surname.."
                onChange={handleChange}
                name="surname"
                value={formData.surname}
                className="border w-full h-12 rounded-xl px-3 outline-none"
              />

              <br />
              <br />

              <input
                type="text"
                placeholder="Enter roll.."
                onChange={handleChange}
                name="roll"
                value={formData.roll}
                className="border w-full h-12 rounded-xl px-3 outline-none"
              />

              <br />
              <br />

              <input
                type="text"
                placeholder="Enter m_number.."
                onChange={handleChange}
                name="m_number"
                value={formData.m_number}
                className="border w-full h-12 rounded-xl px-3 outline-none"
              />

              <br />
              <br />

              <input
                type="text"
                placeholder="Enter city.."
                onChange={handleChange}
                name="city"
                value={formData.city}
                className="border w-full h-12 rounded-xl px-3 outline-none"
              />

              <br />
              <br />

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-blue-500 text-white text-lg font-bold hover:bg-blue-400"
              >
                {editId ? "Update" : "Submit"}
              </button>
            </form>
          </div>

          <hr />

          <h2 className="text-center text-xl sm:text-2xl font-bold mt-3 mb-5">
            All Users
          </h2>

          <div className="w-full overflow-x-auto mb-10">
            <table className="min-w-[700px] lg:w-[80%] w-full mx-auto border-collapse border border-gray-300">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="border px-4 py-3">Name</th>
                  <th className="border px-4 py-3">Surname</th>
                  <th className="border px-4 py-3">Roll</th>
                  <th className="border px-4 py-3">Mobile No</th>
                  <th className="border px-4 py-3">City</th>
                  <th className="border px-4 py-3">Delete</th>
                  <th className="border px-4 py-3">Edit</th>
                </tr>
              </thead>

              <tbody>
                {currentRecords.map((item) => (
                  <tr key={item._id} className="text-center hover:bg-gray-100">
                    <td className="border px-4 py-3">{item.name}</td>

                    <td className="border px-4 py-3">{item.surname}</td>

                    <td className="border px-4 py-3">{item.roll}</td>

                    <td className="border px-4 py-3">{item.m_number}</td>

                    <td className="border px-4 py-3">{item.city}</td>

                    <td className="border px-4 py-3">
                      <MdDelete
                        onClick={() => handleDelete(item._id)}
                        className="text-red-600 text-xl cursor-pointer mx-auto"
                      />
                    </td>

                    <td className="border px-4 py-3">
                      <FaEdit
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 text-lg cursor-pointer mx-auto"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Prev
            </button>

            <span className="text-xl text-blue-600 font-bold">
              {currentPage}/{totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
