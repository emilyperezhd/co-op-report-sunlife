import { useEffect } from "react";
import ReportPage from "@/components/report/ReportPage";
import { FALL_2026 } from "@/components/report/content-fall";

export default function FallReport() {
  useEffect(() => {
    document.title = "Fall 2026 Co-op Work Report · Emily Perez";
  }, []);

  return <ReportPage report={FALL_2026} />;
}