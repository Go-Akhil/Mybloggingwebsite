import { Link } from "react-router-dom";
import { API_URL } from "../api";

export default function PostCard({ post }) {
  const img = post.featuredImage?.url;

  return (
    <div className="post-card">
      <h2>{post.title}</h2>

      {img && <img src={`${API_URL}${img}`} alt={post.title} />}

      <p>{post.excerpt}</p>

      {/* documentId is correct unique identifier */}
      <Link to={`/post/${post.documentId}`}>
        <button className="btn">Read More →</button>
      </Link>
    </div>
  );
}




