import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../api";

export default function PostDetails() {
  const { id } = useParams(); // this is documentId
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/posts?populate=*`)
      .then((res) => {
        const allPosts = res.data.data;
        const found = allPosts.find((p) => p.documentId === id); // find by documentId
        setPost(found);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>{post.title}</h1>

      {post.featuredImage?.url && (
        <img
          src={`${API_URL}${post.featuredImage.url}`}
          alt={post.title}
          style={{ width: "100%", borderRadius: "10px" }}
        />
      )}

      <div style={{ marginTop: "20px" }}>
        {post.content?.map((block, i) => (
          <p key={i}>{block.children?.[0]?.text}</p>
        ))}
      </div>
    </div>
  );
}



