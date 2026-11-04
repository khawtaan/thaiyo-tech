import { FACTORY_STAGES, type FactoryBatch } from "../lib/demo-smart-factory";

// Calendar days from the supplied 21-day reference, not inferred from row order.
const SCHEDULE = [
  { start: 1, end: 1, kind: "prep" },
  { start: 2, end: 2, kind: "prep" },
  { start: 2, end: 2, kind: "prep" },
  { start: 2, end: 2, kind: "prep" },
  { start: 2, end: 14, kind: "process" },
  { start: 2, end: 14, kind: "qc" },
  { start: 15, end: 15, kind: "process" },
  { start: 15, end: 16, kind: "process" },
  { start: 16, end: 16, kind: "process" },
  { start: 17, end: 17, kind: "process" },
  { start: 17, end: 21, kind: "qc" },
  { start: 17, end: 21, kind: "hold" },
  { start: 21, end: 21, kind: "release" },
] as const;

export function FactoryGantt({ batch }: { batch: FactoryBatch }) {
  return <section className="gantt-section">
    <div className="gantt-heading"><div><p className="section-number">PROCESS TIMELINE / BATCH {batch.batchNumber}</p><h2>ลำดับการหมัก</h2><p>{batch.startedAt} · แผนกระบวนการ 21 วัน (จำลอง)</p></div></div>
    <div className="reference-gantt-wrap" tabIndex={0} aria-label="ตารางแผนการผลิต 21 วัน เลื่อนแนวนอนเพื่อดูครบทุกวัน">
      <table className="reference-gantt"><thead><tr><th scope="col">ขั้นตอนการผลิต</th><th scope="col">ระยะเวลา</th>{Array.from({ length: 21 }, (_, i) => <th scope="col" key={i}> {i + 1} </th>)}</tr></thead>
        <tbody>{FACTORY_STAGES.map((stage, index) => {
          const plan = SCHEDULE[index];
          const active = stage.key === batch.stage;
          return <tr key={stage.key} className={active ? "reference-current" : ""}>
            <th scope="row"><span>{stage.key}. {stage.label}</span>{active && <small>กำลังดำเนินการ</small>}</th><td>{stage.duration}</td>
            {Array.from({ length: 21 }, (_, i) => {
              const day = i + 1;
              const scheduled = day >= plan.start && day <= plan.end;
              return <td key={day} className="reference-day" aria-label={`วันที่ ${day}${scheduled ? `: ${stage.label}` : ""}`}>
                {scheduled && <span aria-hidden="true" className={`reference-mark reference-${plan.kind} ${day === plan.start ? "reference-start" : ""} ${day === plan.end ? "reference-end" : ""}`} />}
              </td>;
            })}
          </tr>;
        })}</tbody>
      </table>
    </div>
    <div className="reference-legend">{[["prep", "เตรียมวัตถุดิบ"], ["process", "กระบวนการผลิต"], ["qc", "ตรวจ QC"], ["hold", "กักสินค้ารอผล"], ["release", "ปล่อยสินค้าเมื่อผ่าน"]].map(([kind, label]) => <span key={kind}><i className={`reference-mark reference-${kind}`} />{label}</span>)}</div>
    <p className="reference-note">ทำให้คงตัวและตรวจ QC ก่อนบรรจุ วันที่ 16 · บรรจุ ปิดกระป๋อง และตรวจตะเข็บ วันที่ 17 · การปล่อยสินค้าวันที่ 21 ต้องผ่านการอนุมัติ</p>
  </section>;
}
