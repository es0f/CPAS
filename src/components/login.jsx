
import { useState, useContext } from 'react';
import { UserContext } from '../contexts/usercontext';

const Login = ({onSuccess}) => {
  const { handleLogin } = useContext(UserContext);
  const [inputs, setInputs] = useState({
    username: '',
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
    await handleLogin(inputs); 
    onSuccess();
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        name="username"
        placeholder="Username"
        value={inputs.username}
        onChange={handleInputChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={inputs.password}
        onChange={handleInputChange}
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
