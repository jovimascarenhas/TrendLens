import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTopHeadlines, searchNews } from "../api/newsApi";
import Navbar from "../components/navbar";
import NewsCard from "../components/newsCard";
import type { Article } from "../types/news";

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("general");

  const { data: articles = [], isLoading, isError } = useQuery<Article[]>({
    queryKey: ["news", query, category],
    queryFn: () => (query ? searchNews(query) : fetchTopHeadlines(category)),
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition">
      <Navbar onSearch={setQuery} />
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error fetching news.</p>}
        {articles.map((article, idx) => (
          <NewsCard key={idx} article={article} />
        ))}
      </div>
    </div>
  );
}
