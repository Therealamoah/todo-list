import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Welcome from './pages/Welcome';
import CreateTask from './pages/CreateTask';
import TaskList from './pages/TaskList';
import EditTask from './pages/EditTask';

function App() {
  return (
    <Router>
      <Header />
      <div className="max-w-4xl mx-auto p-4">
        <Routes>
  <Route path="/" element={<Welcome />} />
  <Route path="/create" element={<CreateTask />} />
  <Route path="/tasks" element={<TaskList />} />
  <Route path="/edit/:id" element={<EditTask />} />
  <Route path="*" element={<Welcome />} />   {/* ← this line makes /anything show Welcome */}
</Routes>
      </div>
    </Router>
  );
}

export default App;