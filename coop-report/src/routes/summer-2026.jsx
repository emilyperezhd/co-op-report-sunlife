import { useEffect } from "react";
import ReportPage from "@/components/report/ReportPage";
import { SUMMER_2026 } from "@/components/report/content-summer";

export default function SummerReport() {
  useEffect(() => {
    document.title = "Summer 2026 Co-op Work Report · Emily Perez";
  }, []);

  return <ReportPage report={SUMMER_2026} />;
}