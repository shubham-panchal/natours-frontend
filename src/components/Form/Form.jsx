import { useState } from "react";

const Form = ({ mode, onFormSubmit }) => {
  const isSignup = mode === "signup";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirm: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
    setError("");
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
    };

    if (!payload.email || !payload.password || (isSignup && !payload.name)) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isSignup && payload.password !== payload.passwordConfirm) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onFormSubmit(payload);
    } catch (submitError) {
      setError(
        submitError?.response?.data?.message ||
          submitError?.message ||
          "Unable to submit the form. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleFormSubmit}>
      {isSignup && (
        <div className="form__group">
          <label className="form__label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            className="form__input"
            type="text"
            placeholder="John Snow"
            autoComplete="name"
            required
            value={formData.name}
            onChange={handleInputChange}
          />
        </div>
      )}
      <div className="form__group">
        <label className="form__label" htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          name="email"
          className="form__input"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
          value={formData.email}
          onChange={handleInputChange}
        />
      </div>
      <div className="form__group ma-bt-md">
        <label className="form__label" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          className="form__input"
          type="password"
          placeholder="••••••••"
          autoComplete={isSignup ? "new-password" : "current-password"}
          required
          minLength={8}
          value={formData.password}
          onChange={handleInputChange}
        />
      </div>
      {isSignup && (
        <div className="form__group ma-bt-md">
          <label className="form__label" htmlFor="passwordConfirm">
            Confirm Password
          </label>
          <input
            id="passwordConfirm"
            name="passwordConfirm"
            className="form__input"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            required
            minLength={8}
            value={formData.passwordConfirm}
            onChange={handleInputChange}
          />
        </div>
      )}
      {error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}
      <div className="form__group">
        <button className="btn btn--green" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : isSignup ? "Sign up" : "Log in"}
        </button>
      </div>
    </form>
  );
};

export default Form;
