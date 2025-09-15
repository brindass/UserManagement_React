import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import App from "./App"
import Login from "./pages/login/Login"
import Register from './pages/register/Register'
import Profile from './pages/profile/Profile'

export default function App() {
  return (
    <Router>
      <Routes>
         {/* <Route path="/" element={<App />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path ="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}