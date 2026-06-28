import { Card, Badge } from "@repo/ui";

export function MetricsGrid() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
      <Card title="Total Active Users" description="Real-time verified organization members">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "2rem", fontWeight: 700 }}>1,284</span>
          <Badge variant="success">+12%</Badge>
        </div>
      </Card>

      <Card title="System Performance" description="Average API latency across edge regions">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "2rem", fontWeight: 700 }}>24 ms</span>
          <Badge variant="info">Optimal</Badge>
        </div>
      </Card>

      <Card title="Security Baseline" description="Automated policy compliance status">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "2rem", fontWeight: 700 }}>100%</span>
          <Badge variant="success">Compliant</Badge>
        </div>
      </Card>
    </div>
  );
}
