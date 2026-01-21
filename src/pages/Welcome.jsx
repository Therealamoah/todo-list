import { Link } from 'react-router-dom';
import { CheckCircle, ListTodo, Zap } from 'lucide-react';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Hero Section */}
          <div className="space-y-4">
            <div className="inline-block p-3 bg-blue-500 rounded-2xl shadow-lg mb-4">
              <ListTodo className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Welcome to{' '}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Task0 Master
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Organize your life, boost productivity, and achieve your goals with our intuitive task management app.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold text-lg text-gray-900 mb-2">Stay Organized</h3>
              <p className="text-gray-600 text-sm">Keep all your tasks in one place and never miss a deadline.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <Zap className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
              <h3 className="font-semibold text-lg text-gray-900 mb-2">Boost Productivity</h3>
              <p className="text-gray-600 text-sm">Prioritize tasks and focus on what matters most.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <ListTodo className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-lg text-gray-900 mb-2">Simple & Intuitive</h3>
              <p className="text-gray-600 text-sm">Easy to use interface designed for efficiency.</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12">
            <Link to="/create">
              <button className="group relative px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <span className="relative z-10">Create Your First Task</span>
                <div className="absolute inset-0 bg-linear-to-r from-blue-700 to-purple-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </Link>
            <p className="text-sm text-gray-500 mt-4">Get started in seconds, no signup required</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;