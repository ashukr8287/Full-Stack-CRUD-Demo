import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Post() {
  const navigate = useNavigate();
  const [data, setdata] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // Fetch posts from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(false);
        setLoading(true);
        const res = await axios.get("http://localhost:8080/post");
        setTimeout(() => {
          setdata(res.data);
          setLoading(false);
        }, 500); // optional: simulate delay
      } catch (err) {
        setLoading(false);
        setError(true);
        console.error("Error fetching posts:", err);
      }
    };
    fetchData();
  }, []);


  if (loading) {
    return <div className="text-3xl font-bold text-center my-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-3xl font-bold text-center my-10">API Error...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      {data.length === 0 ? (
        <div className="text-2xl font-bold text-center my-10">No Posts Found</div>
      ) : (
        data.map((item) => (
          <div
            key={item.id}
            className="border p-4 m-2 rounded shadow flex items-center justify-between hover:bg-gray-50 transition"
          >
            <Link to={`/post/${item.id}`} className="flex-1">
              <h1 className="text-xl font-bold">{item.name}</h1>
              <p className="text-md">{item.content}</p>
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

export default Post;
