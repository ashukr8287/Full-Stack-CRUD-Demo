import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UpdatePost() {
    const navigate=useNavigate()
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(false);
        setLoading(true);
        const res = await axios.get(`http://localhost:8080/post/${id}`);
        setTimeout(() => {
          setData(res.data);
          setLoading(false); // stop loading after 10 sec
        }, 500);
      } catch (err) {
        setLoading(false);
        setError(true);
          console.error("API Error:", err);
      }
    };
    fetchData();
  }, [id]);

  const changeHandler=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }


  const submitHandler = async (e) => {
    e.preventDefault()
  try {
    await axios.patch(`http://localhost:8080/post/${id}`, {
      name: data.name,
      content: data.content,
    });

    alert("Post Updated Successfully!");
    navigate(`/post/${id}`);
  } catch (err) {
    console.error("Update Error:", err);
    alert("Update Failed!");
  }
};


  if (loading)
    
    return <div className="text-3xl font-bold text-center my-10">Loading...</div>;
    
  if (error) return <div>Post not found</div>;
  if (!data) return <div>Post not found</div>;

  return (
   <form onSubmit={submitHandler} method="POST" className="bg-white text-gray-500 max-w-[340px] mx-4 p-6 text-left text-sm rounded-lg border border-gray-300/60 mx-auto my-10">
            <label className="font-medium" htmlFor="email">Project Title</label>
            <input id="email" className="w-full border mt-1.5 mb-4 border-gray-500/30 outline-none rounded py-2.5 px-3" type="text" placeholder="Enter title" name="name" value={data.name} onChange={changeHandler} required />
            <label className="font-medium" htmlFor="content">Content</label>
            <textarea rows="3" id="content" className="w-full resize-none border mt-1.5 border-gray-500/30 outline-none rounded py-2.5 px-3" type="text" placeholder="Enter content" required name="content" value={data.content} onChange={changeHandler}></textarea>
            <div className="flex items-center justify-between">
                <button type="submit" className="my-3 bg-indigo-500 py-2 px-5 rounded text-white font-medium">Update</button>
            </div>
        </form>
  )
}

export default UpdatePost