import React, { useState } from "react";

const InputField = ({ type, placeholder, icon }) => {
  // State to manage password visibility
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  return (
    <div className="input-Wrapper">
      <input
        type={type === "password" ? (isPasswordShown ? "text" : "password") : type}
        placeholder={placeholder}
        className="input-field"
        required
      />
      {/* Icon for the input field */}
      <i className="material-symbols-rounded"> {icon} </i>
      {type === "password" && (
        <i
          onClick={() => setIsPasswordShown((prevState) => !prevState)}
          className="material-symbols-rounded eye-icon"
        >
          {isPasswordShown ? "visibility" : "visibility_off"}
        </i>
      )}
    </div>
  );
};

export default InputField;
