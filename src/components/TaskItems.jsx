import { Link } from 'react-router-dom';
import  useTaskStore  from '../stores/store';

const TaskItem = ({ task, isSelected, onSelect }) => {
  const { toggleComplete, deleteTask } = useTaskStore();

  return (
    <div className="border border-gray-300 p-4 my-4 flex items-center rounded">
      <input type="checkbox" checked={isSelected} onChange={onSelect} className="mr-4" />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{task.title}</h3>
        <p className="text-gray-600">{task.description}</p>
        <p className="text-sm">Status: {task.completed ? 'Completed' : 'Pending'}</p>
      </div>
      <div className="flex space-x-2">
        {/* Only show edit and delete for pending task  */}
        {!task.completed && (
          <>
        <Link to={`/edit/${task.id}`} className="text-blue-500 hover:underline">Edit</Link>
        <button onClick={() => deleteTask(task.id)} className='text-red-500 hover:underline'>Delete</button>
        </>  
        )}
        <button onClick={() => toggleComplete(task.id)} className="text-green-500 hover:underline">
          {task.completed ? 'Mark Pending' : 'Mark Complete'}
        </button>
      </div>
    </div>
  );
};

export default TaskItem;