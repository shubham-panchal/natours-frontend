import Form from "../../components/Form/Form";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleFormSubmit = async (formData) => {
    await signup(formData);
    navigate("/");
  };
  return (
    <main className="main">
      <div className="login-form">
        <h2 className="heading-secondary ma-bt-lg">Create your account</h2>
        <Form mode="signup" onFormSubmit={handleFormSubmit} />
      </div>
    </main>
  );
};

export default Signup;
