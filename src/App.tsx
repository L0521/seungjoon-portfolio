import "./App.css";
import { lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PortfolioLayout from "./layout/PortfolioLayout";

const AboutPage = lazy(() => import("./pages/about/AboutPage"));
const ProjectsPage = lazy(() => import("./pages/projects/ProjectsPage"));
const ProjectDetailPage = lazy(
  () => import("./pages/projects/ProjectDetailPage")
);
const ActivitiesPage = lazy(() => import("./pages/activities/ActivitiesPage"));
const ActivityDetailPage = lazy(
  () => import("./pages/activities/ActivityDetailPage")
);
const FeedbackPage = lazy(() => import("./pages/feedback/FeedbackPage"));

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioLayout />}>
        <Route index element={<Navigate to="/about" replace />} />
        <Route
          path="about"
          element={
            <div className="flex-1 flex flex-col justify-center px-6 md:p-0">
              <AboutPage />
            </div>
          }
        />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:id" element={<ProjectDetailPage />} />
        <Route path="activities" element={<ActivitiesPage />} />
        <Route path="activities/:id" element={<ActivityDetailPage />} />
        <Route path="feedback" element={<FeedbackPage />} />
        <Route path="*" element={<Navigate to="/about" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
