import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import Button from "../components/Button";
import "../styles/welcome.css";
const Welcome = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="welcome-page">

        <div className="welcome-content">
          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
          </p>

          <Button
            text="Create Account"
            className="primary-btn"
            onClick={() => navigate("/register")}
          />

          <Button
            text="Already Registered? Login"
            className="secondary-btn"
            onClick={() => navigate("/login")}
          />
        </div>

      </div>
    </MobileLayout>
  );
};

export default Welcome;