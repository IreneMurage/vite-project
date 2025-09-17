import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./screens/Login";
import StudentDashBoard from "./screens/Dashboard";
import StudentAnalytics from "./screens/Dashboard/Analytics";
import AddStudent from "./screens/Dashboard/Add";
import ListStudent from "./screens/Dashboard/StudentList";

function APP() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<Login />}></Route>
        {/* Nested */}
        <Route path="/student" element={<StudentDashBoard />}>
          <Route path="" element={<StudentAnalytics />} />
          <Route path="add" element={<AddStudent />} />
          <Route path="list" element={<ListStudent />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default APP;