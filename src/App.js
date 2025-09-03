import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotesPage from "./pages/NotesPage";
import SharedNotePage from "./pages/SharedNotePage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route → Login */}
        <Route path="/" element={<LoginPage />} />
        
        {/* Registration */}
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Protected user notes page */}
        <Route path="/notes" element={<NotesPage />} />
        
        {/* Public shared note page */}
        <Route path="/share/:noteId" element={<SharedNotePage />} />
      </Routes>
    </Router>
  );
}

export default App;
