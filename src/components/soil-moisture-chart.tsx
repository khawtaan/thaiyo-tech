"use client";

import { useId } from "react";

export default function SoilMoistureChart({ points }: { points: Array<{ label: string; value: number }> }) {
  const gradient = useId().replace(/:/g, "");
  const last = points.at(-1);
  if (!last) return <p>ยังไม่มีข้อมูลความชื้นดิน</p>;
  const values = points.map(p => p.value);
  const xy = points.map((p, i) => ({ x: 52 + i * (480 / Math.max(points.length - 1, 1)), y: 232 - p.value * 1.85 }));
  const line = xy.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
  return <div className="soil-chart">
<div className="soil-chart-summary"><div><small>ค่าล่าสุด · {last.label}</small><strong>{last.value}<span>%</span></strong></div><p>ต่ำสุด <b>{Math.min(...values)}%</b> · สูงสุด <b>{Math.max(...values)}%</b><br />ค่าเฉลี่ย <b>{(values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)}%</b></p></div>
    <figure>
      <svg viewBox="0 0 580 285" role="img" aria-label={`แนวโน้มความชื้นดิน สเกล 0 ถึง 100 เปอร์เซ็นต์: ${points.map(p => `${p.label} ${p.value}%`).join(", ")}`}>
        <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b7832f" stopOpacity=".24" /><stop offset="100%" stopColor="#b7832f" stopOpacity=".02" /></linearGradient></defs>
        {[0, 25, 50, 75, 100].map(value => <g key={value}><line x1="52" x2="532" y1={232 - value * 1.85} y2={232 - value * 1.85} className="soil-chart-grid" /><text x="38" y={236 - value * 1.85} textAnchor="end" className="soil-chart-axis">{value}%</text></g>)}
        <path d={`${line} L ${xy.at(-1)!.x} 232 L 52 232 Z`} fill={`url(#${gradient})`} />
        <path d={line} className="soil-chart-line" />
        {points.map((point, i) => <g key={point.label}><circle cx={xy[i].x} cy={xy[i].y} r="5" className="soil-chart-dot"><title>{point.label}: {point.value}%</title></circle><text x={xy[i].x} y={xy[i].y - 14} textAnchor="middle" className="soil-chart-value">{point.value}%</text><text x={xy[i].x} y="261" textAnchor="middle" className="soil-chart-axis">{point.label}</text></g>)}
      </svg>
      <figcaption>ข้อมูลจำลองรายวัน · สเกลคงที่ 0–100%</figcaption>
    </figure>
    <details className="soil-chart-details"><summary>ดูข้อมูลรายวันทั้งหมด</summary><table><caption className="sr-only">ความชื้นดินรายวัน</caption><thead><tr><th scope="col">วัน</th><th scope="col">ความชื้นดิน (%)</th></tr></thead><tbody>{points.map(p => <tr key={p.label}><th scope="row">{p.label}</th><td>{p.value}%</td></tr>)}</tbody></table></details>
  </div>;
}
