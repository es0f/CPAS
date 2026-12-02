
import { useState, useContext } from 'react';
import { UserContext } from '../contexts/usercontext';

const Register = () => {
  const { handleRegister } = useContext(UserContext);
  const [inputs, setInputs] = useState({
    username: '',
    email: '',
    password: '',
  });
  const handleInputChange = (event) => {
    setInputs({
      ...inputs,
      [event.target.name]: event.target.value,
    });
  };
  const handleSubmit = async (event) => {
    event.preventDefault();

    const result = await handleRegister(inputs);
    console.log(result);
    if (result?.message === 'user created') {
    onSuccess();
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input
        name="username"
        placeholder="Username"
        value={inputs.username}
        onChange={handleInputChange}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={inputs.email}
        onChange={handleInputChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={inputs.password}
        onChange={handleInputChange}
      />
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;
