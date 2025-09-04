import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { EmployeesAPI } from "../api";

export default function EmployeeList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const { data } = await EmployeesAPI.list();
      setRows(
        (data || []).map((r) => ({
          id: r.id,
          name: r.Name ?? "",
          email: r.Email ?? "",
          phone: r.Phone ?? "",
          department: r.Department ?? "",
        }))
      );
    } catch (e) {
      console.error(e);
      alert("Failed to fetch employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    try {
      await EmployeesAPI.remove(id);
      setRows((rs) => rs.filter((r) => r.id !== id));
    } catch (e) {
      console.error(e);
      alert("Delete failed.");
    }
  };

  if (loading) return <p>Loading employees...</p>;

  return (
    <div>
      <button onClick={() => navigate("/add")}>+ Add Employee</button>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
                        <th>Phone</th>
           
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.phone}</td>
              
              <td>
                <button onClick={() => navigate(`/edit/${e.id}`)}>Edit</button>
                <button onClick={() => handleDelete(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
