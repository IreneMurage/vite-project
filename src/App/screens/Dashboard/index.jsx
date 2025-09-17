import { Outlet } from "react-router-dom";

function MainDash() {
  return (
    <div>
      <h1>Main Dash</h1>
      <Outlet />
    </div>
  );
}

export default MainDash;