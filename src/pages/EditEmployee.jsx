import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EmployeesAPI } from "../api";
import EmployeeForm from "../components/EmployeeForm";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const { data } = await EmployeesAPI.get(id);
        setInitialValues({
          name: data.Name ?? "",
          
          phone: data.Phone ?? "",
          
        });
      } catch (e) {
        console.error(e);
        alert("Failed to load employee");
      } finally {
        setLoading(false);
      }
    };
    loadEmployee();
  }, [id]);

  const handleUpdate = async (values) => {
    try {
      setSubmitting(true);
      await EmployeesAPI.update(id, {
        Name: values.name,       
        Phone: values.phone,
        
      });
      navigate("/");
    } catch (e) {
      console.error(e);
      alert("Update failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading employee...</p>;
  if (!initialValues) return null;

  return <EmployeeForm initialValues={initialValues} onSubmit={handleUpdate} submitting={submitting} />;
}
