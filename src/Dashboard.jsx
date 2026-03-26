import React from "react";
import UserProfile from "./UserProfile";

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>

      <UserProfile username="Rakesh" age={25} isAdmin={true} />

      <UserProfile username="Amit" age={30} isAdmin={false} />

      <UserProfile username="Rahul" age={22} />
    </div>
  );
};

export default Dashboard;