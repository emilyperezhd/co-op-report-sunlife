import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/styles/report.css";
import HomePage from "@/routes/index";
import SummerReport from "@/routes/summer-2026";
import FallReport from "@/routes/fall-2026";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/summer-2026" element={<SummerReport />} />
        <Route path="/fall-2026" element={<FallReport />} />
      </Routes>
    </BrowserRouter>
  );
}