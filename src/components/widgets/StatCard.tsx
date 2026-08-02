interface StatCardProps {
  label: string;
  value: string | number;
  accent?: "default" | "amber" | "green" | "red";
}

const accentMap: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "#3B5BFD",
  amber: "#D97706",
  green: "#16A34A",
  red: "#DC2626",
};

export default function StatCard({ label, value, accent = "default" }: StatCardProps) {
  return (
    <div className="stat-card" style={{ borderTopColor: accentMap[accent] }}>
      <span className="stat-card-label">{label}</span>
      <span className="stat-card-value">{value}</span>
    </div>
  );
}
