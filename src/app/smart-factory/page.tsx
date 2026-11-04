"use client";

import { useState } from "react";
import Image from "next/image";
import { FactoryGantt } from "@/components/factory-gantt";
import factoryPlan from "../../../public/images/ThaiYo_Fac_iso.jpg";
import { DEMO_FACTORY_BATCHES, FACTORY_STAGES, type FactoryBatch, type FactorySensor } from "@/lib/demo-smart-factory";

function StatusPill({ status }: { status: FactoryBatch["status"] }) {
  const labels = { "on-track": "กำลังดำเนินการ", review: "รอตรวจทาน", blocked: "หยุดชั่วคราว" };
  return <span className={`factory-status factory-status-${status}`}><i />{labels[status]}</span>;
}

// Percent coordinates measured against the full, uncropped factory illustration.
const SENSOR_ANCHORS: Record<number, { left: string; top: string }> = {
  1: { left: "18%", top: "43%" },
  2: { left: "25%", top: "30%" },
  3: { left: "34%", top: "39%" },
  4: { left: "40%", top: "28%" },
  5: { left: "47%", top: "49%" },
  6: { left: "54%", top: "26%" },
  7: { left: "65%", top: "27%" },
  8: { left: "68%", top: "36%" },
  9: { left: "78%", top: "32%" },
  10: { left: "84%", top: "44%" },
  11: { left: "59%", top: "32%" },
  12: { left: "78%", top: "64%" },
  13: { left: "88%", top: "69%" },
};

function IsometricPlant({ batch, selectedSensor, onSelect }: { batch: FactoryBatch; selectedSensor: FactorySensor | null; onSelect: (sensor: FactorySensor) => void }) {
  return (
    <div className="factory-plant" aria-label="แผนผังโรงงานหมักจำลอง 7 โซน พร้อมตำแหน่ง sensor">
      <Image className="factory-plan-image" src={factoryPlan} alt="แผนผังโรงงานหมักข้าวแบบ isometric แบ่งเป็น Zone A ถึง Zone G" fill priority sizes="(max-width: 800px) 100vw, 65vw" />
      {batch.sensors.map((sensor) => (
        <button key={sensor.id} className={`sensor-dot ${sensor.status === "attention" ? "sensor-attention" : ""} ${selectedSensor?.id === sensor.id ? "sensor-selected" : ""}`} style={SENSOR_ANCHORS[sensor.stage] ?? sensor.position} onClick={() => onSelect(sensor)} aria-pressed={selectedSensor?.id === sensor.id} aria-label={`${sensor.label}: ${sensor.value} ${sensor.unit}`}>
          <span /><strong>{sensor.id}</strong>
        </button>
      ))}
      <div className="plant-live"><span className="live-pulse" /> LIVE · DEMO</div>
    </div>
  );
}

export default function SmartFactoryPage() {
  const [batchId, setBatchId] = useState(DEMO_FACTORY_BATCHES[0].batchNumber);
  const [selectedSensor, setSelectedSensor] = useState<FactorySensor | null>(null);
  const batch = DEMO_FACTORY_BATCHES.find((item) => item.batchNumber === batchId) ?? DEMO_FACTORY_BATCHES[0];
  const currentStage = FACTORY_STAGES.findIndex((stage) => stage.key === batch.stage);

  return (
    <main className="factory-page page-shell">
      <header className="factory-header"><a href="/main" className="text-link">← Back to ThaiYo</a><div className="factory-header-meta"><span className="section-number">SMART FACTORY / 05</span><span className="demo-badge">DEMO DATA</span></div></header>
      <section className="factory-hero"><div><p className="section-number">FERMENTATION CONTROL ROOM</p><h1>ภาพรวมโรงงาน<br /><em>ที่กำลังหมัก</em></h1><p>ติดตาม batch, ตำแหน่ง sensor และสถานะกระบวนการหมักในมุมมองเดียว</p></div><label className="factory-selector">เลือก batch<select value={batchId} onChange={(event) => { setBatchId(event.target.value); setSelectedSensor(null); }}>{DEMO_FACTORY_BATCHES.map((item) => <option key={item.batchNumber} value={item.batchNumber}>{item.batchNumber} · {item.product.split(" · ")[0]}</option>)}</select></label></section>

      <section className="factory-kpis" aria-label="Factory overview"><article><span>กำลังหมัก</span><strong>04</strong><small>batch active</small></article><article><span>รอตรวจ QC</span><strong>02</strong><small>ต้องติดตาม</small></article><article><span>พร้อมบรรจุ</span><strong>01</strong><small>batch cleared</small></article><article><span>Sensor online</span><strong>18/20</strong><small>90% response</small></article></section>

      <section className="factory-main-grid"><article className="factory-map-card"><div className="factory-card-heading"><div><p className="section-number">FACTORY FLOOR / LIVE VIEW</p><h2>แผนผังกระบวนการ</h2></div><StatusPill status={batch.status} /></div><IsometricPlant batch={batch} selectedSensor={selectedSensor} onSelect={setSelectedSensor} /><div className="sensor-legend"><span><i className="legend-online" /> Online</span><span><i className="legend-attention" /> Attention</span><span>คลิกจุดเพื่อดูค่า sensor</span></div></article>
        <aside className="factory-detail-card"><p className="section-number">BATCH DETAIL / SELECTED</p><div className="batch-title-row"><div><h2>{batch.batchNumber}</h2><p>{batch.product}</p></div><span className="batch-progress">{batch.progress}%</span></div><div className="progress-track"><span style={{ width: `${batch.progress}%` }} /></div><dl className="batch-facts"><div><dt>สถานะปัจจุบัน</dt><dd>{FACTORY_STAGES[currentStage].label}</dd></div><div><dt>ปริมาณโดยประมาณ</dt><dd>{batch.yield}</dd></div><div><dt>ผู้ดูแล</dt><dd>{batch.operator}</dd></div><div><dt>จุดตรวจถัดไป</dt><dd>{batch.nextCheckpoint}</dd></div></dl>{selectedSensor ? <div className="sensor-detail"><span className="section-number">SELECTED SENSOR · {selectedSensor.id}</span><strong>{selectedSensor.label}</strong><b>{selectedSensor.value} <small>{selectedSensor.unit}</small></b><p>{selectedSensor.status === "attention" ? "ควรตรวจสอบค่าล่าสุดโดยผู้ควบคุม" : "ส่งข้อมูลปกติ · อัปเดตเมื่อ 2 นาทีที่แล้ว"}</p></div> : <div className="sensor-empty">เลือกจุด sensor บนแผนผังเพื่อดูรายละเอียดแบบ realtime (จำลอง)</div>}</aside>
      </section>

      <FactoryGantt batch={batch} />

      <section className="factory-events"><div><p className="section-number">EVENT LOG / DEMO</p><h2>เหตุการณ์ของ batch</h2><p className="event-snapshot">ข้อมูลจำลอง ณ {batch.observedAt}</p></div><div className="event-list">{batch.events.map((event) => <div className="event-row" key={`${event.at}-${event.label}`}><span>{event.at}</span><div><strong>{event.label}</strong><small>{event.status}</small></div><i className={event.status === "กำลังทำงาน" ? "event-live" : ""} /></div>)}</div></section>
      <p className="dashboard-disclaimer">ข้อมูลทั้งหมดในหน้านี้เป็น Demo data สำหรับสาธิตแนวคิด Smart Factory ไม่ใช่ข้อมูล sensor หรือผลตรวจ QC จริง</p>
    </main>
  );
}
