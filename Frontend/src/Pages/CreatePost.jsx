import React, { useState } from "react";
import axios from "axios";
import {  useNavigate } from "react-router-dom";

function CreatePost() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    content: ""
  });

  // 🔥 Handle Input Change
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // 🔥 Handle Form Submit
  const submitHandler = async (e) => {
    e.preventDefault(); // ❗ Page reload prevent

    try {
      const res = await axios.post("http://localhost:8080/create", data);

      alert("Post Created Successfully ✅");
   // 🔥 Reset Form
      setData({
        name: "",
        content: ""
      });

      navigate("/post")

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white text-gray-500 max-w-[340px] p-6 text-left text-sm rounded-lg border border-gray-300/60 mx-auto my-10"
    >
      <label className="font-medium">Project Title</label>
      <input
        className="w-full border mt-1.5 mb-4 border-gray-500/30 outline-none rounded py-2.5 px-3"
        type="text"
        placeholder="Enter title"
        name="name"
        value={data.name}
        onChange={changeHandler}
        required
      />

      <label className="font-medium">Content</label>
      <textarea
        rows="3"
        className="w-full resize-none border mt-1.5 border-gray-500/30 outline-none rounded py-2.5 px-3"
        placeholder="Enter content"
        name="content"
        value={data.content}
        onChange={changeHandler}
        required
      ></textarea>

      <div className="flex items-center justify-between">
        <button
          type="submit"
          className="my-3 bg-indigo-500 py-2 px-5 rounded text-white font-medium"
        >
          Create Post
        </button>
      </div>
    </form>
  );
}

export default CreatePost;
