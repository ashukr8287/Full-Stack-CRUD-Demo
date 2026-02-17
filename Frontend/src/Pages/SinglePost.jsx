import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function SinglePost() {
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
        if (err.response?.status === 404) {
          navigate("/post"); // All posts page
        } else {
          console.error("API Error:", err);
        }
      }
    };

    fetchData();
  }, [id]);

    // Delete post both frontend & backend
  const deleteHandler = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/post/${id}`);
      // Remove post from frontend immediately
      navigate("/post")
      alert("Post Deleted Successfully!");
    } catch (err) {
      console.error("Error deleting post:", err);
      alert("Error deleting post!");
    }
  };

  if (loading)

    return <div className="text-3xl font-bold text-center my-10">Loading...</div>;
    
  if (error) return <div>Post not found</div>;
  if (!data) return <div>Post not found</div>;

  return (
    <div className="border p-2 m-2 rounded shadow flex items-center justify-between max-w-4xl mx-auto">
      <div>
        <h1 className="text-xl font-bold">{data.name}</h1>
        <h3 className="text-md">{data.content}</h3>
      </div>
      <div>
        <div className="bg-green-400 py-2 px-6 rounded inline-block m-2" onClick={()=>navigate(`/post/${data.id}/update`)}>
          Edit-Post
        </div>
        <div className="bg-red-400 py-2 px-6 rounded inline-block m-2" onClick={()=>deleteHandler(data.id)}>
          Delete-Post
        </div>
      </div>
    </div>
  );
}

export default SinglePost;
