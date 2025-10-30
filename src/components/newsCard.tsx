import { motion } from "framer-motion";
import type { Article } from "../types/news";

interface NewsCardProps {
  article: Article;
}

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="border rounded-lg shadow-md p-3 hover:shadow-xl transition bg-white dark:bg-gray-800"
    >
      {article.urlToImage && (
        <img src={article.urlToImage} alt={article.title} className="rounded-md mb-2" />
      )}
      <h3 className="font-semibold text-lg">{article.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{article.description}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 mt-2 inline-block"
      >
        Read More →
      </a>
    </motion.div>
  );
}
