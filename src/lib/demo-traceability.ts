export type DemoBatchStatus = "published" | "pending" | "recalled" | "expired";

export type DemoBatch = {
  code: string;
  batchNumber: string;
  status: DemoBatchStatus;
  statusLabel: string;
  productName: string;
  riceVariety: string;
  origin: string;
  productionNote: string;
};

const DEMO_BATCHES: Record<string, DemoBatch> = {
  "TY-DEMO-QR-001": {
    code: "TY-DEMO-QR-001",
    batchNumber: "TY-2026-DEMO-001",
    status: "published",
    statusLabel: "Published demo batch",
    productName: "ThaiYo Sticky Rice Sato",
    riceVariety: "ข้าวเหนียว กข.6",
    origin: "ภาคตะวันออกเฉียงเหนือ · จังหวัดร้อยเอ็ด",
    productionNote: "ข้อมูลการผลิตตัวอย่างสำหรับ mockup",
  },
  "TY-DEMO-PENDING": {
    code: "TY-DEMO-PENDING",
    batchNumber: "TY-2026-DEMO-002",
    status: "pending",
    statusLabel: "รอการเผยแพร่ข้อมูล",
    productName: "ThaiYo Sticky Rice Sato",
    riceVariety: "ยังไม่มีการระบุ",
    origin: "ยังไม่มีการระบุ",
    productionNote: "Batch นี้ยังไม่พร้อมเผยแพร่ข้อมูล",
  },
  "TY-DEMO-RECALLED": {
    code: "TY-DEMO-RECALLED",
    batchNumber: "TY-2026-DEMO-003",
    status: "recalled",
    statusLabel: "หยุดการเผยแพร่ชั่วคราว",
    productName: "ThaiYo Sticky Rice Sato",
    riceVariety: "ยังไม่มีการระบุ",
    origin: "ยังไม่มีการระบุ",
    productionNote: "โปรดติดตามประกาศจาก ThaiYo ก่อนใช้งานข้อมูล batch นี้",
  },
  "TY-DEMO-EXPIRED": {
    code: "TY-DEMO-EXPIRED",
    batchNumber: "TY-2025-DEMO-004",
    status: "expired",
    statusLabel: "ข้อมูลหมดอายุ",
    productName: "ThaiYo Sticky Rice Sato",
    riceVariety: "ยังไม่มีการระบุ",
    origin: "ยังไม่มีการระบุ",
    productionNote: "ข้อมูลนี้หมดอายุสำหรับการสาธิต",
  },
};

const DEFAULT_BATCH: DemoBatch = {
  code: "",
  batchNumber: "TY-2026-DEMO-NEW",
  status: "published",
  statusLabel: "Published demo batch",
  productName: "ThaiYo Sticky Rice Sato",
  riceVariety: "ข้าวเหนียว กข.6",
  origin: "ภาคตะวันออกเฉียงเหนือ · จังหวัดร้อยเอ็ด",
  productionNote: "ข้อมูลการผลิตตัวอย่างสำหรับ mockup",
};

export function normalizeDemoCode(code: string) {
  return code.trim().toUpperCase().replace(/\s+/g, "-");
}

export function getDemoBatch(code: string): DemoBatch {
  const normalizedCode = normalizeDemoCode(code);
  return DEMO_BATCHES[normalizedCode] ?? { ...DEFAULT_BATCH, code: normalizedCode };
}
