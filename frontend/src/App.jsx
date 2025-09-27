import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Layouts
import FacultyLayout from "./Components/layouts/FacultyLayout";

// Pages (Faculty)
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import FacultyCalendar from "./Pages/faculty/FacultyCalender";
import FacultyCourses from "./Pages/faculty/FacultyCourses";
import FacultySections from "./Pages/faculty/FacultySections";
import FacultyFeedback from "./Pages/faculty/FacultyFeedback";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/faculty" replace />} />
        {/* Faculty Routes */}
        <Route path="/faculty" element={<FacultyLayout />}>
          <Route index element={<FacultyDashboard />} /> {/* /faculty */}
          <Route path="calendar" element={<FacultyCalendar />} />
          <Route path="courses" element={<FacultyCourses />} />
          <Route path="sections" element={<FacultySections />} />
          <Route path="feedback" element={<FacultyFeedback />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
