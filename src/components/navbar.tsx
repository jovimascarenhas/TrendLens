import { useThemeStore } from "../store/themeStore";

interface NavbarProps {
  onSearch: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  const { darkMode, toggleTheme } = useThemeStore();

  return (
    <nav className={`p-4 flex justify-between items-center ${darkMode ? "bg-gray-900 text-white" : "bg-white shadow"}`}>
      <h1 className="text-2xl font-bold">📰 TrendLens</h1>
      <input
        type="text"
        placeholder="Search news..."
        className="border px-3 py-1 rounded-md"
        onChange={(e) => onSearch(e.target.value)}
      />
      <button
        onClick={toggleTheme}
        className="px-3 py-1 bg-blue-600 text-white rounded-md ml-2"
      >
        {darkMode ? "Light" : "Dark"}
      </button>
    </nav>
  );
}
