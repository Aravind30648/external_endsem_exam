import useForm from "./hooks/useForm";

function LoginForm() {
  const { formData, handleChange, handleSubmit } = useForm({
    email: "",
    password: ""
  });

  const submitLogin = () => {
    alert("Login Submitted! Check console.");
  };

  return (
    <form onSubmit={handleSubmit(submitLogin)}>
      <h2>Student Login</h2>

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
      /><br/><br/>

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={handleChange}
      /><br/><br/>

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;
