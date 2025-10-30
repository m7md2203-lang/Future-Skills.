import { BrowserRouter as Router, Routes, Route } from "react-router";
import { LanguageProvider } from "@/react-app/contexts/LanguageContext";
import HomePage from "@/react-app/pages/Home";
import BrowsePage from "@/react-app/pages/Browse";
import UniversitiesPage from "@/react-app/pages/Universities";
import SkillDetail from "@/react-app/pages/SkillDetail";
import Challenge from "@/react-app/pages/Challenge";
import UniversityDetail from "@/react-app/pages/UniversityDetail";

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/universities" element={<UniversitiesPage />} />
          <Route path="/skill/:skillId" element={<SkillDetail />} />
          <Route path="/challenge/:challengeId" element={<Challenge />} />
          <Route path="/university/:universityId" element={<UniversityDetail />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}
