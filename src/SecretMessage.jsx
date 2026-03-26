import React, { useState } from "react";

const SecretMessage = () => {
  const [isChecked, setIsChecked] = useState(false);

  const handleChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div>
      <label>
        <input type="checkbox" onChange={handleChange} />
        Show Secret
      </label>

      {isChecked && <p>This is a secret message 🔒</p>}
    </div>
  );
};

export default SecretMessage;