import axios from "axios";
import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";
import SearchBar from "../components/SearchBar";
import TagFilter from "../components/TagFilter";
import Pagination from "../components/Pagination";
import Hero from "../components/Hero";
import { API_URL } from "../api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [tags, setTags] = useState([]);
  const limit = 6;

  const fetchPosts = async (search = "", tag = "") => {
    let url = `${API_URL}/api/posts?populate=*&pagination[start]=${
      (page - 1) * limit
    }&pagination[limit]=${limit}`;

    if (search) url += `&filters[title][$containsi]=${search}`;
    if (tag) url += `&filters[tags][$containsi]=${tag}`;

    const res = await axios.get(url);
    setPosts(res.data.data);
  };

  useEffect(() => {
    fetchPosts();

    axios.get(`${API_URL}/api/posts?populate=*`).then((res) => {
      const allTags = [];

      res.data.data.forEach((p) => {
        // tags is a multiline string → split it
        const tagList =
          typeof p.tags === "string"
            ? p.tags.split("\n").map((t) => t.trim())
            : [];

        tagList.forEach((t) => allTags.push(t));
      });

      setTags([...new Set(allTags)]);
    });
  }, [page]);

  return (
    <div>
      <Hero />

      <div className="container">
        <SearchBar onSearch={(q) => fetchPosts(q)} />

        <TagFilter tags={tags} onSelect={(t) => fetchPosts("", t)} />

        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

        <Pagination
          page={page}
          onNext={() => setPage(page + 1)}
          onPrev={() => setPage(page - 1)}
        />
      </div>
    </div>
  );
}





