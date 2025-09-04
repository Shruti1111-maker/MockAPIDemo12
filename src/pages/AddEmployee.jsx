import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { EmployeesAPI } from "../api";
import EmployeeForm from "../components/EmployeeForm";

export default function AddEmployee() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (values) => {
    try {
      setSubmitting(true);
      await EmployeesAPI.create({
        Name: values.name,
         Phone: values.phone,
        
      });
      navigate("/");
    } catch (e) {
      console.error(e);
      alert("Create failed");
    } finally {
      setSubmitting(false);
    }
  };

  return <EmployeeForm onSubmit={handleCreate} submitting={submitting} />;
}
