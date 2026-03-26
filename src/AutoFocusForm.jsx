import React, { useRef, useEffect } from "react";

const FocusForm = () => {
  // Create reference
  const firstInputRef = useRef(null);

  // Auto focus when page loads
  useEffect(() => {
    firstInputRef.current.focus();
  }, []);

  // Focus when button is clicked
  const handleFocus = () => {
    firstInputRef.current.focus();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Registration Form</h2>

      <form>
        <div>
          <label>First Name:</label>
          <br />
          <input
            ref={firstInputRef}
            type="text"
            placeholder="Enter first name"
          />
        </div>

        <br />

        <div>
          <label>Email:</label>
          <br />
          <input
            type="email"
            placeholder="Enter email"
          />
        </div>

        <br />

        <div>
          <label>Password:</label>
          <br />
          <input
            type="password"
            placeholder="Enter password"
          />
        </div>

        <br />

        <button type="button" onClick={handleFocus}>
          Focus First Input
        </button>
      </form>
    </div>
  );
};

export default FocusForm;