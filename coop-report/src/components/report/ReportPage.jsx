import ReportHeader from "@/components/report/ReportHeader";
import Hero from "@/components/report/Hero";
import EmployerSection from "@/components/report/EmployerSection";
import GoalsSection from "@/components/report/GoalsSection";
import WorkSection from "@/components/report/WorkSection";
import GallerySection from "@/components/report/GallerySection";
import ConclusionSection from "@/components/report/ConclusionSection";
import AcknowledgmentsSection from "@/components/report/AcknowledgmentsSection";
import ReportFooter from "@/components/report/ReportFooter";

export default function ReportPage({ report }) {
  return (
    <div className="site report" id="top">
      <ReportHeader term={report.term} />
      <main>
        <Hero report={report} />
        <EmployerSection report={report} />
        <GoalsSection report={report} />
        <WorkSection report={report} />
        <GallerySection report={report} />
        <ConclusionSection report={report} />
        <AcknowledgmentsSection report={report} />
      </main>
      <ReportFooter report={report} />
    </div>
  );
}