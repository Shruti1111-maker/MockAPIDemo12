import { useState, useEffect } from "react";

export default function EmployeeForm({ initialValues, onSubmit, submitting }) {
  const [form, setForm] = useState({
    name: "",
        phone: "",
    
  });

  useEffect(() => {
    if (initialValues) setForm(initialValues);
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
      </div>
      
      <div>
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
      </div>
     

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
