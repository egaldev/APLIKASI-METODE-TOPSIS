import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Criteria from "./pages/Criteria";
import Alternatives from "./pages/Alternatives";
import Scores from "./pages/Scores";
import Result from "./pages/Result";
import Users from "./pages/Users";
import Register from "./pages/Register";



import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/criteria"
        element={
          <ProtectedRoute>
            <Criteria />
          </ProtectedRoute>
        }
      />

      <Route
        path="/alternatives"
        element={
          <ProtectedRoute>
            <Alternatives />
          </ProtectedRoute>
        }
      />

      <Route
        path="/scores"
        element={
          <ProtectedRoute>
            <Scores />
          </ProtectedRoute>
        }
      />

      <Route
        path="/result"
        element={
          <ProtectedRoute>
            <Result />
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <Users />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;