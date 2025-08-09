import { BrowserRouter as Router, Routes, Route } from "react-router";
import Game from "@/react-app/pages/Game";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Game />} />
      </Routes>
    </Router>
  );
}
