import useForm from "./hooks/useForm";

function RegisterForm() {
  const { formData, handleChange, handleSubmit } = useForm({
    name: "",
    email: "",
    course: "",
  });

  const submitRegister = () => {
    alert("Registration Submitted! Check console.");
  };

  return (
    <form onSubmit={handleSubmit(submitRegister)}>
      <h2>Student Registration</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={formData.course}
        onChange={handleChange}
      />
      <br /><br />

      <button type="submit">Register</button>
    </form>
  );
}

export default RegisterForm;
