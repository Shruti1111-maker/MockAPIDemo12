import { Routes, Route, Link, Navigate } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Employee CRUD (MockAPI)</h1>
        <nav>
          <Link to="/">Employees</Link>
          <Link to="/add">Add Employee</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/edit/:id" element={<EditEmployee />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

