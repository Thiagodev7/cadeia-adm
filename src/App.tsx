import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { AdminLayout } from "./components/layout/AdminLayout";
import DashboardPage from "./pages/dashboard/page";
import TenantsPage from "./pages/tenants/page";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="tenants" element={<TenantsPage />} />
          {/* Add other routes here as placeholders for now */}
          <Route path="*" element={<div className="p-4">Página não encontrada</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
