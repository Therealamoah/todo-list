import { useState } from 'react';
import TaskItem from '../components/TaskItems';
import { useTaskStore } from '../stores/store';

const TaskList = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const { bulkComplete, bulkDelete } = useTaskStore();
  const [selected, setSelected] = useState([]);

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const handleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleBulkComplete = () => {
    bulkComplete(selected);
    setSelected([]);
  };

  const handleBulkDelete = () => {
    bulkDelete(selected);
    setSelected([]);
  };

  const renderTasks = (taskList, title) => (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      {taskList.length === 0 ? (
        <p className="text-gray-500">No tasks here.</p>
      ) : (
        taskList.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            isSelected={selected.includes(task.id)}
            onSelect={() => handleSelect(task.id)}
          />
        ))
      )}
    </div>
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Task List</h1>
      {selected.length > 0 && (
        <div className="mb-4">
          <button onClick={handleBulkComplete} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 mr-2">
            Mark Selected Complete
          </button>
          <button onClick={handleBulkDelete} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
            Delete Selected
          </button>
        </div>
      )}
      {renderTasks(activeTasks, 'Active Tasks (Not Completed)')}
      {renderTasks(completedTasks, 'Completed Tasks')}
    </div>
  );
};

export default TaskList;