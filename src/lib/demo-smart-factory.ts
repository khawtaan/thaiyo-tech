export type FactoryStage = number;

export type FactorySensor = {
  id: string;
  label: string;
  value: string;
  unit: string;
  status: "online" | "attention";
  position: { left: string; top: string };
  stage: FactoryStage;
};

export type FactoryBatch = {
  batchNumber: string;
  product: string;
  startedAt: string;
  observedAt: string;
  stage: FactoryStage;
  status: "on-track" | "review" | "blocked";
  progress: number;
  yield: string;
  operator: string;
  nextCheckpoint: string;
  events: Array<{ at: string; label: string; status: string }>;
  sensors: FactorySensor[];
};

export const FACTORY_STAGES: Array<{ key: FactoryStage; label: string; short: string; duration: string }> = [
  { key: 1, label: "ตรวจรับ ล้าง และแช่ข้าว", short: "รับและแช่", duration: "1 วัน" },
  { key: 2, label: "นึ่งและเตรียมข้าว", short: "นึ่งข้าว", duration: "2–4 ชม." },
  { key: 3, label: "ย่อยแป้งและปรับอุณหภูมิ", short: "ย่อยแป้ง", duration: "4–8 ชม." },
  { key: 4, label: "เติมหัวเชื้อและเริ่มหมัก", short: "เติมหัวเชื้อ", duration: "ไม่เกิน 1 ชม." },
  { key: 5, label: "หมักควบคุมอุณหภูมิ", short: "กำลังหมัก", duration: "≈13 วัน" },
  { key: 6, label: "ตรวจ QC ระหว่างหมัก", short: "QC ระหว่างหมัก", duration: "รายวัน" },
  { key: 7, label: "แยกกากและกรอง", short: "แยกกาก", duration: "2–4 ชม." },
  { key: 8, label: "พักและปรับคุณลักษณะตามสูตร", short: "ปรับสูตร", duration: "12–24 ชม." },
  { key: 9, label: "ทำให้คงตัวและตรวจ QC ก่อนบรรจุ", short: "ทำให้คงตัว", duration: "4–8 ชม." },
  { key: 10, label: "บรรจุ ปิดกระป๋อง และตรวจตะเข็บ", short: "บรรจุ", duration: "4–8 ชม." },
  { key: 11, label: "ตรวจ QC สินค้าสำเร็จรูป", short: "QC สินค้าสำเร็จรูป", duration: "เผื่อ 5 วัน" },
  { key: 12, label: "กักสินค้ารอผล QC", short: "กักรอ QC", duration: "≈5 วัน" },
  { key: 13, label: "ทบทวนผลและอนุมัติปล่อยสินค้า", short: "อนุมัติปล่อย", duration: "เมื่อผ่าน" },
];

const FACTORY_BATCH_SNAPSHOTS: FactoryBatch[] = [
  {
    batchNumber: "TY-2603-018",
    product: "ThaiYo Original · Craft Sato",
    startedAt: "เริ่มกระบวนการ 15 มี.ค. 2026 · 08:30 น.",
    observedAt: "27 มี.ค. 2026 · วันที่ 13 ของแผน",
    stage: 5,
    status: "on-track",
    progress: 62,
    yield: "1,240 L",
    operator: "ทีมผลิต A",
    nextCheckpoint: "QC ระหว่างหมัก · 28 มี.ค. 2026",
    events: [
      { at: "15 มี.ค. 2026", label: "ตรวจรับ ล้าง และแช่ข้าว · วันที่ 1", status: "เสร็จแล้ว" },
      { at: "16 มี.ค. 2026", label: "เติมหัวเชื้อและเริ่มหมัก · วันที่ 2", status: "เสร็จแล้ว" },
      { at: "27 มี.ค. 2026", label: "หมักควบคุมอุณหภูมิ · วันที่ 13", status: "กำลังทำงาน" },
      { at: "28 มี.ค. 2026", label: "ตรวจ QC ระหว่างหมัก · วันที่ 14", status: "รอดำเนินการ" },
    ],
    sensors: [
      { id: "S-A1", label: "โกดังข้าว · ความชื้น", value: "12.4", unit: "%", status: "online", position: { left: "17%", top: "44%" }, stage: 1 },
      { id: "S-B1", label: "ห้องนึ่ง · อุณหภูมิ", value: "98.6", unit: "°C", status: "online", position: { left: "29%", top: "42%" }, stage: 2 },
      { id: "S-B2", label: "ห้องปรับอุณหภูมิ", value: "34.2", unit: "°C", status: "online", position: { left: "29%", top: "55%" }, stage: 3 },
      { id: "S-C1", label: "ถังหมัก A-01", value: "28.4", unit: "°C", status: "online", position: { left: "43%", top: "39%" }, stage: 4 },
      { id: "S-C2", label: "ถังหมัก A-02", value: "28.1", unit: "°C", status: "online", position: { left: "47%", top: "52%" }, stage: 5 },
      { id: "S-D1", label: "QC Lab · pH", value: "4.2", unit: "pH", status: "attention", position: { left: "56%", top: "38%" }, stage: 6 },
      { id: "S-D2", label: "QC Lab · finished", value: "ผ่าน", unit: "QC", status: "online", position: { left: "56%", top: "49%" }, stage: 11 },
      { id: "S-E1", label: "ถังแยกกาก", value: "420", unit: "L/h", status: "online", position: { left: "68%", top: "42%" }, stage: 7 },
      { id: "S-E2", label: "ถังพักตามสูตร", value: "26.8", unit: "°C", status: "online", position: { left: "68%", top: "54%" }, stage: 8 },
      { id: "S-F1", label: "เครื่องบรรจุ", value: "86", unit: "%", status: "online", position: { left: "82%", top: "41%" }, stage: 9 },
      { id: "S-F2", label: "ตรวจตะเข็บ", value: "99.8", unit: "%", status: "online", position: { left: "87%", top: "55%" }, stage: 10 },
      { id: "S-G1", label: "ห้องพักสินค้า", value: "18.6", unit: "°C", status: "online", position: { left: "84%", top: "62%" }, stage: 12 },
      { id: "S-G2", label: "ปล่อยสินค้า", value: "รอ QC", unit: "สถานะ", status: "attention", position: { left: "87%", top: "70%" }, stage: 13 },
    ],
  },
  {
    batchNumber: "TY-2603-017",
    product: "ThaiYo Yuzu · Craft Sato",
    startedAt: "เริ่มกระบวนการ 14 มี.ค. 2026 · 14:00 น.",
    observedAt: "31 มี.ค. 2026 · วันที่ 18 ของแผน",
    stage: 11,
    status: "review",
    progress: 84,
    yield: "980 L",
    operator: "ทีมผลิต B",
    nextCheckpoint: "ทบทวนผลเพื่ออนุมัติปล่อยสินค้า · 3 เม.ย. 2026 (เมื่อ QC ผ่าน)",
    events: [
      { at: "14 มี.ค. 2026", label: "ตรวจรับ ล้าง และแช่ข้าว · วันที่ 1", status: "เสร็จแล้ว" },
      { at: "27 มี.ค. 2026", label: "สิ้นสุดการหมักควบคุมอุณหภูมิ · วันที่ 14", status: "เสร็จแล้ว" },
      { at: "30 มี.ค. 2026", label: "บรรจุ ปิดกระป๋อง และตรวจตะเข็บ · วันที่ 17", status: "เสร็จแล้ว" },
      { at: "31 มี.ค. 2026", label: "ตรวจ QC สินค้าสำเร็จรูป · วันที่ 18", status: "รอตรวจทาน" },
      { at: "3 เม.ย. 2026", label: "ทบทวนผลและอนุมัติปล่อยสินค้าเมื่อ QC ผ่าน · วันที่ 21", status: "รอดำเนินการ" },
    ],
    sensors: [
      { id: "S-B6", label: "ถังหมัก B-01", value: "25.8", unit: "°C", status: "online", position: { left: "47%", top: "52%" }, stage: 5 },
      { id: "S-D7", label: "ห้อง QC", value: "4.1", unit: "pH", status: "attention", position: { left: "56%", top: "38%" }, stage: 11 },
      { id: "S-F8", label: "ไลน์บรรจุ", value: "0", unit: "%", status: "online", position: { left: "82%", top: "41%" }, stage: 9 },
    ],
  },
];

// Both batches share the same thirteen process checkpoints and room layout.
export const DEMO_FACTORY_BATCHES: FactoryBatch[] = FACTORY_BATCH_SNAPSHOTS.map((batch, index) => ({
  ...batch,
  sensors: FACTORY_BATCH_SNAPSHOTS[0].sensors.map((sensor) => {
    const stage = sensor.id === "S-F1" ? 10 : sensor.stage;
    const label = sensor.id === "S-F2" ? "ทำให้คงตัว · อุณหภูมิ" : sensor.label;
    const checkpoint = sensor.id === "S-F2" ? 9 : stage;
    const shared = { ...sensor, stage: checkpoint, label };
    if (index === 0) return sensor.id === "S-F2" ? { ...shared, value: "26.5", unit: "°C" } : shared;
    const overrides: Record<string, Partial<FactorySensor>> = {
      "S-C1": { label: "ถังหมัก B-01", value: "25.8" },
      "S-C2": { label: "ถังหมัก B-02", value: "25.6" },
      "S-D1": { value: "4.1", status: "online" },
      "S-D2": { value: "รอตรวจทาน", status: "attention" },
      "S-F1": { value: "100" },
      "S-F2": { value: "26.0", unit: "°C" },
    };
    return { ...shared, ...overrides[sensor.id] };
  }),
}));
