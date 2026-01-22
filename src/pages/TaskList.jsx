import { useState } from 'react';
import TaskItem from '../components/TaskItems';
import useTaskStore from '../stores/store';
import { CheckCheck, Trash2, ListChecks, Archive, Filter } from 'lucide-react';

const TaskList = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const { bulkComplete, bulkDelete } = useTaskStore();
  const [selected, setSelected] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const handleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (taskList) => {
    const taskIds = taskList.map(t => t.id);
    const allSelected = taskIds.every(id => selected.includes(id));
    
    if (allSelected) {
      setSelected(prev => prev.filter(id => !taskIds.includes(id)));
    } else {
      setSelected(prev => [...new Set([...prev, ...taskIds])]);
    }
  };

  const handleBulkComplete = () => {
    bulkComplete(selected);
    setSelected([]);
  };

  const handleBulkDelete = () => {
    bulkDelete(selected);
    setSelected([]);
  };

  const renderTasks = (taskList, title, icon) => {
    const allSelected = taskList.length > 0 && taskList.every(t => selected.includes(t.id));
    
    return (
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {icon}
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
              {taskList.length}
            </span>
          </div>
          {taskList.length > 0 && (
            <button
              onClick={() => handleSelectAll(taskList)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              <CheckCheck className="w-4 h-4" />
              {allSelected ? 'Deselect All' : 'Select All'}
            </button>
          )}
        </div>
        
        {taskList.length === 0 ? (
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
            <Archive className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No tasks here yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {taskList.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                isSelected={selected.includes(task.id)}
                onSelect={() => handleSelect(task.id)}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return activeTasks;
      case 'completed':
        return completedTasks;
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Tasks</h1>
        <p className="text-gray-600">
          {tasks.length === 0 
            ? 'Start by creating your first task' 
            : `${activeTasks.length} active, ${completedTasks.length} completed`}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-md font-medium transition-all ${
            filter === 'all'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            All ({tasks.length})
          </div>
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-4 py-2 rounded-md font-medium transition-all ${
            filter === 'active'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Pending ({activeTasks.length})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-md font-medium transition-all ${
            filter === 'completed'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Completed ({completedTasks.length})
        </button>
      </div>

      {/* Bulk Actions Bar */}
      {selected.length > 0 && (
        <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCheck className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-blue-900">
              {selected.length} task{selected.length > 1 ? 's' : ''} selected
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleBulkComplete}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium shadow-sm"
            >
              <CheckCheck className="w-4 h-4" />
              Mark Complete
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium shadow-sm"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Task Lists */}
      {filter === 'all' ? (
        <>
          {renderTasks(
            activeTasks,
            'Pending Tasks',
            <ListChecks className="w-7 h-7 text-blue-600" />
          )}
          {renderTasks(
            completedTasks,
            'Completed Tasks',
            <CheckCheck className="w-7 h-7 text-green-600" />
          )}
        </>
      ) : (
        <div className="mb-8">
          <div className="space-y-3">
            {filteredTasks.length === 0 ? (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                <Archive className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No {filter} tasks.</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  isSelected={selected.includes(task.id)}
                  onSelect={() => handleSelect(task.id)}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;