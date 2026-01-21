import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gray-100 p-4 text-center">
      <h1 className="text-2xl font-bold">TaskApp</h1> {/* Simple text logo */}
      <nav className="mt-2">
        <Link to="/" className="mx-4 hover:underline">Home</Link>
        <Link to="/create" className="mx-4 hover:underline">Create Task</Link>
        <Link to="/tasks" className="mx-4 hover:underline">Tasks</Link>
      </nav>
    </header>
  );
};

export default Header;