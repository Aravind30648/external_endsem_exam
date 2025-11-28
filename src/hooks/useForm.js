import { useState } from "react";

export default function useForm(initialValues) {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    callback(formData);
  };

  return { formData, handleChange, handleSubmit };
}
