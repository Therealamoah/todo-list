import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="text-center mt-12">
      <h1 className="text-3xl font-bold">Welcome to My Task App</h1>
      <Link to="/create">
        <button className="mt-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Create a task</button>
      </Link>
    </div>
  );
};

export default Welcome;