"use client";

import { useState } from "react";
import Image from "next/image";
import { DEMO_FARMS } from "@/lib/demo-smart-farm";

export default function SmartFarmPage() {
  const [farmId, setFarmId] = useState(DEMO_FARMS[0].farmId);
  const farm = DEMO_FARMS.find((item) => item.farmId === farmId) ?? DEMO_FARMS[0];

  return (
    <main className="dashboard-page page-shell">
      <header className="demo-header"><a href="/main" className="text-link">← Back to ThaiYo</a><span className="demo-badge">DEMO DATA</span></header>
      <section className="dashboard-hero" aria-labelledby="farm-title">
        <div><p className="section-number">SMART FARM / 04</p><h1 id="farm-title">ภาพรวมฟาร์ม<br /><em>ที่เชื่อมกับวัตถุดิบ</em></h1></div>
        <label className="farm-selector">เลือกพื้นที่ตัวอย่าง<select value={farmId} onChange={(event) => setFarmId(event.target.value)}>{DEMO_FARMS.map((item) => <option key={item.farmId} value={item.farmId}>{item.name}</option>)}</select></label>
      </section>
      <section className="dashboard-section" aria-labelledby="farm-overview-title">
        <div className="dashboard-section-heading"><div><p className="section-number">FARM OVERVIEW / DEMO</p><h2 id="farm-overview-title">{farm.name}</h2><p>{farm.region} · จังหวัด{farm.province} · {farm.observedAt}</p></div><span className="status-pill status-pill-demo">ชุดข้อมูลจำลอง</span></div>
        <div className="farm-kpi-grid">{farm.metrics.map((metric) => <article className={`farm-kpi farm-kpi-${metric.tone}`} key={metric.key}><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.unit}</small></article>)}</div>
      </section>
      <section className="farm-dashboard-grid" aria-label="Farm dashboard details">
        <article className="dashboard-card field-card"><p className="section-number">FIELD STATUS / DEMO</p><h2>แปลงตัวอย่างที่เชื่อมกับ batch</h2>{farm.fields.map((field) => <div className="field-row" key={field.id}><div><strong>{field.id}</strong><p>{field.crop} · {field.area}</p></div><span>{field.status}</span></div>)}</article>
        <article className="dashboard-card origin-map-dashboard"><p className="section-number">ORIGIN AREA / DEMO</p><h2>พื้นที่ระดับจังหวัด</h2><div className="farm-map-visual" role="img" aria-label={`แผนที่ประเทศไทยจำลอง ไฮไลต์จังหวัด${farm.province}`}><Image src="/images/thailand-origin-map.png" alt="" width={1024} height={1536} /><span>ประเทศไทย</span><strong style={{ left: farm.mapPosition.left, top: farm.mapPosition.top }}>จังหวัด{farm.province}</strong></div></article>
        <article className="dashboard-card trend-card"><p className="section-number">SEVEN-DAY TREND / DEMO</p><h2>ความชื้นดิน</h2><div className="trend-chart" role="img" aria-label="กราฟแนวโน้มความชื้นดินจำลอง พร้อมค่าเปอร์เซ็นต์รายวัน"><div className="trend-y-axis" aria-hidden="true"><small>100%</small><small>75%</small><small>50%</small><small>25%</small><small>0%</small></div><div className="trend-plot">{farm.trend.map((point) => <div className="trend-bar-column" key={point.label}><b>{point.value}%</b><span style={{ height: `${point.value}%` }} title={`${point.label}: ${point.value}%`} /><small>{point.label}</small></div>)}</div></div></article>
        <article className="dashboard-card weather-card"><p className="section-number">WEATHER SAMPLE / DEMO</p><h2>แนวโน้มสภาพอากาศจำลอง</h2><p className="weather-caption">ข้อมูลตัวอย่างย้อนหลัง 2 วัน · วันนี้ · ล่วงหน้า 3 วัน ไม่ใช่พยากรณ์อากาศจากหน่วยงานทางการ</p><div className="weather-list">{farm.weather.map((day) => <div className={`weather-row ${day.day === "วันนี้" ? "weather-row-today" : ""}`} key={day.date}><div><strong>{day.day}</strong><small>{day.date}</small></div><span className="weather-icon" aria-hidden="true">{day.icon}</span><div><b>{day.temperature}</b><small>{day.condition}</small></div><small>{day.rain}</small></div>)}</div></article>
      </section>
      <p className="dashboard-disclaimer">ข้อมูลทั้งหมดในหน้านี้เป็นข้อมูลจำลองสำหรับสาธิตแนวคิด Smart Farm — ไม่ใช่ข้อมูล sensor, ผลผลิต, สภาพอากาศ หรือคำแนะนำทางการเกษตรจากแหล่งจริง</p>
    </main>
  );
}

