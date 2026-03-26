import React, { useState } from "react";

const SearchBar = () => {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Type something..."
        onChange={handleChange}
      />

      <p>Uppercase: {text.toUpperCase()}</p>
    </div>
  );
};

export default SearchBar;