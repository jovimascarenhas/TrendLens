import axios from "axios";
import type { Article } from "../types/news";

const BASE_URL = "https://newsapi.org/v2";
const API_KEY = import.meta.env.VITE_NEWS_API_KEY as string;

export const fetchTopHeadlines = async (category = "general", page = 1): Promise<Article[]> => {
  const { data } = await axios.get(`${BASE_URL}/top-headlines`, {
    params: { country: "us", category, page, pageSize: 10, apiKey: API_KEY },
  });
  return data.articles;
};

export const searchNews = async (query: string): Promise<Article[]> => {
  const { data } = await axios.get(`${BASE_URL}/everything`, {
    params: { q: query, sortBy: "publishedAt", pageSize: 10, apiKey: API_KEY },
  });
  return data.articles;
};
