import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { CatalogPage } from "./pages/CatalogPage";
import { MaterialDetailPage } from "./pages/MaterialDetailPage";
import { ProtectedRoute } from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/materials"
        element={
          <ProtectedRoute>
            <CatalogPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/materials/:id"
        element={
          <ProtectedRoute>
            <MaterialDetailPage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/materials" replace />} />
      <Route path="*" element={<Navigate to="/materials" replace />} />
    </Routes>
  );
}

export default App;
