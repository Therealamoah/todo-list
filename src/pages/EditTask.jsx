import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTaskStore } from '../stores/store';

const EditTask = () => {
  const { id } = useParams();
  const taskId = parseInt(id);
  const tasks = useTaskStore((state) => state.tasks);
  const editTask = useTaskStore((state) => state.editTask);
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === taskId);

  const [title, setTitle] = useState(task ? task.title : '');
  const [description, setDescription] = useState(task ? task.description : '');

  useEffect(() => {
    if (!task) {
      navigate('/tasks'); // Redirect if task not found
    }
  }, [task, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      editTask(taskId, { title, description });
      navigate('/tasks');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Edit Task</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Update Task</button>
      </form>
    </div>
  );
};

export default EditTask;