import styled from "styled-components";
import { useTheme } from "../../context/ThemeContext";

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Wrapper>
      <label className="switch">
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={toggleTheme}
        />
        <span className="slider" />
      </label>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  .switch {
    position: relative;
    width: 52px;
    height: 28px;
  }

  .switch input {
    opacity: 0;
  }

  .slider {
    position: absolute;
    inset: 0;
    background: #334155;
    border-radius: 999px;
    cursor: pointer;
  }

  .slider::before {
    content: "";
    position: absolute;
    height: 20px;
    width: 20px;
    left: 4px;
    bottom: 4px;
    background: white;
    border-radius: 50%;
    transition: 0.3s;
  }

  input:checked + .slider {
    background: #6366f1;
  }

  input:checked + .slider::before {
    transform: translateX(24px);
  }
`;

export default ThemeSwitch;
