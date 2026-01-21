import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useTaskStore from '../stores/store';
import { Save, X, Edit3, Calendar, AlignLeft, Tag, ArrowLeft, AlertCircle } from 'lucide-react';

const EditTask = () => {
  const { id } = useParams();
  const taskId = parseInt(id);
  const tasks = useTaskStore((state) => state.tasks);
  const editTask = useTaskStore((state) => state.editTask);
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === taskId);

  const [title, setTitle] = useState(task ? task.title : '');
  const [description, setDescription] = useState(task ? task.description : '');
  const [priority, setPriority] = useState(task ? task.priority || 'medium' : 'medium');
  const [dueDate, setDueDate] = useState(task ? task.dueDate || '' : '');
  const [category, setCategory] = useState(task ? task.category || '' : '');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (!task) {
      navigate('/tasks');
    }
  }, [task, navigate]);

  useEffect(() => {
    if (task) {
      const changed = 
        title !== task.title ||
        description !== task.description ||
        priority !== (task.priority || 'medium') ||
        dueDate !== (task.dueDate || '') ||
        category !== (task.category || '');
      setHasChanges(changed);
    }
  }, [title, description, priority, dueDate, category, task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      editTask(taskId, { 
        title, 
        description,
        priority,
        dueDate,
        category: category || undefined
      });
      navigate('/tasks');
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to leave?');
      if (confirmed) {
        navigate('/tasks');
      }
    } else {
      navigate('/tasks');
    }
  };

  const priorityColors = {
    low: 'bg-green-100 text-green-700 border-green-300',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    high: 'bg-red-100 text-red-700 border-red-300'
  };

  if (!task) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-purple-500 rounded-xl">
            <Edit3 className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900">Edit Task</h2>
        </div>
        <p className="text-gray-600">Update your task details and keep things organized.</p>
      </div>

      {/* Unsaved Changes Warning */}
      {hasChanges && (
        <div className="mb-6 bg-amber-50 border-l-4 border-amber-500 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-900">You have unsaved changes</p>
            <p className="text-sm text-amber-800">Don't forget to save your updates before leaving.</p>
          </div>
        </div>
      )}

      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Task Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Enter task title..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <AlignLeft className="w-4 h-4" />
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details about your task..."
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all outline-none resize-none"
            />
          </div>

          {/* Priority and Due Date Row */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Priority */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Priority
              </label>
              <div className="flex gap-2">
                {['low', 'medium', 'high'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setPriority(level)}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium capitalize transition-all border-2 ${
                      priority === level
                        ? priorityColors[level]
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="w-4 h-4" />
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all outline-none"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Tag className="w-4 h-4" />
              Category (Optional)
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Work, Personal, Shopping..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all outline-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={!hasChanges}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-lg transition-all shadow-md ${
                hasChanges
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 transform hover:scale-[1.02] hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Save className="w-5 h-5" />
              {hasChanges ? 'Save Changes' : 'No Changes'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all"
            >
              <X className="w-5 h-5" />
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Task Info */}
      <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-4">
        <h3 className="font-semibold text-gray-900 mb-2">📋 Task Information</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p>• Task ID: #{task.id}</p>
          <p>• Status: {task.completed ? '✅ Completed' : '⏳ Active'}</p>
          <p>• Created: {new Date(task.createdAt || Date.now()).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};

export default EditTask;