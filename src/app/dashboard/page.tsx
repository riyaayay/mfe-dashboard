import DashboardShell from "@/components/DashboardShell";

export default function DashboardPage() {
  return (
    <main className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">TaskFlow</p>
          <h1>Analytics Dashboard</h1>
        </div>
        <p className="page-subtitle">
          Each panel below is loaded as an independent module, composed together by this host shell — the
          same pattern used in Micro Frontend architectures.
        </p>
      </header>
      <DashboardShell />
    </main>
  );
}
