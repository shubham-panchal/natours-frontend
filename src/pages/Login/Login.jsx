import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Form from "../../components/Form/Form";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleFormSubmit = async (formData) => {
    await login(formData);
    navigate("/");
  };

  return (
    <main className="main">
      <div className="login-form">
        <h2 className="heading-secondary ma-bt-lg">Log into your account</h2>
        <Form mode="login" onFormSubmit={handleFormSubmit} />
      </div>
    </main>
  );
};

export default Login;
