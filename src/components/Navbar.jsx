import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-2xl text-gray-800 dark:text-white">Rick & Morty Wiki</h1>
        <div className="space-x-6 text-gray-700 dark:text-gray-300">
          <Link to="/" className="hover:text-blue-500 transition">Home</Link>
          <Link to="/characters" className="hover:text-blue-500 transition">Characters</Link>
          <Link to="/episodes" className="hover:text-blue-500 transition">Episodes</Link>
          <Link to="/locations" className="hover:text-blue-500 transition">Locations</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
