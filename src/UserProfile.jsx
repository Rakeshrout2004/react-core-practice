import React from "react";

const UserProfile = ({ username, age, isAdmin = false }) => {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
      }}
    >
      <h3>User: {username}</h3>
      <p>Age: {age}</p>
      <p>Admin: {isAdmin ? "Yes" : "No"}</p>
    </div>
  );
};

export default UserProfile;