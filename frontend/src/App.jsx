
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import AddNote from './pages/AddNote';
import UpdateNote from './pages/UpdateNote';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/add-note" element={<ProtectedRoute><AddNote /></ProtectedRoute>} />
        <Route path="/update-note/:id" element={<ProtectedRoute><UpdateNote /></ProtectedRoute>} />
      </Routes>
    </Router>
  )
}

export default App