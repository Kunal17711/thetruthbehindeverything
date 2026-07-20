import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReportCard } from "@/components/ReportCard";
import { reports } from "@/data/reports";

export const metadata: Metadata = { title: "Investigations", description: "Browse evidence files on political claims, public institutions, protest movements, and viral statements.", alternates: { canonical: "/investigations" } };
export default function InvestigationsPage(){return <div className="shell pageWrap"><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Investigations"}]} /><header className="pageHeader"><p className="eyebrow">Public case files</p><h1>Investigations</h1><p>Every file shows its claim, evidence limits, source register, author, review date, and correction status.</p></header><div className="reportGrid">{reports.map(report=><ReportCard key={report.slug} report={report}/>)}</div></div>}
