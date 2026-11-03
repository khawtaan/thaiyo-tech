export type DemoBatchStatus = "published" | "pending" | "recalled" | "expired";

export type DemoTimelineEvent = {
  label: string;
  detail: string;
  status: "approved" | "demo";
};

export type DemoBatch = {
  code: string;
  batchNumber: string;
  status: DemoBatchStatus;
  statusLabel: string;
  productName: string;
  riceVariety: string;
  origin: string;
  productionNote: string;
  originStory?: string;
  timeline?: DemoTimelineEvent[];
  originArea?: { region: string; province: string; disclosure: string };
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
    originStory: "ข้าวเหนียว กข.6 จาก จังหวัดร้อยเอ็ด เป็น วัตถุดิบหลัก ของ ThaiYo เราคัดเลือก เมล็ดข้าว ที่สะท้อน อัตลักษณ์ ของ ภาคอีสาน และ เชื่อมโยง เรื่องราว ของ แหล่งปลูก เข้ากับ ประสบการณ์ การดื่ม ที่ร่วมสมัย รสชาติ ที่ได้ จึง มี ความนุ่มนวล หอม ข้าว และ ดื่มง่าย ข้อมูล ชุดนี้ เป็น เรื่องเล่า สำหรับ mockup เพื่อให้ ผู้ดื่ม มองเห็น ที่มา ของ วัตถุดิบ อย่างชัดเจน โดย แสดง เฉพาะ ระดับ จังหวัด และ ไม่เปิดเผย พิกัด หรือ รายละเอียด พื้นที่ ที่อาจ กระทบ ความเป็นส่วนตัว ของ ชุมชน",
    timeline: [
      { label: "วัตถุดิบ", detail: "ข้าวเหนียว กข.6 · ภาคตะวันออกเฉียงเหนือ", status: "approved" },
      { label: "การตรวจสอบ", detail: "ข้อมูล mockup ณ วันที่ 15 มีนาคม 2026", status: "demo" },
      { label: "การบรรจุ", detail: "ThaiYo Sticky Rice Sato · ขนาด 330 ml", status: "approved" },
    ],
    originArea: { region: "ภาคตะวันออกเฉียงเหนือ", province: "จังหวัดร้อยเอ็ด", disclosure: "แสดงระดับภูมิภาคและจังหวัดเท่านั้น ไม่เปิดเผยพิกัดจริง" },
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
  originStory: "ข้าวเหนียว กข.6 จาก จังหวัดร้อยเอ็ด เป็น วัตถุดิบหลัก ของ ThaiYo เราคัดเลือก เมล็ดข้าว ที่สะท้อน อัตลักษณ์ ของ ภาคอีสาน และ เชื่อมโยง เรื่องราว ของ แหล่งปลูก เข้ากับ ประสบการณ์ การดื่ม ที่ร่วมสมัย รสชาติ ที่ได้ จึง มี ความนุ่มนวล หอม ข้าว และ ดื่มง่าย ข้อมูล ชุดนี้ เป็น เรื่องเล่า สำหรับ mockup เพื่อให้ ผู้ดื่ม มองเห็น ที่มา ของ วัตถุดิบ อย่างชัดเจน โดย แสดง เฉพาะ ระดับ จังหวัด และ ไม่เปิดเผย พิกัด หรือ รายละเอียด พื้นที่ ที่อาจ กระทบ ความเป็นส่วนตัว ของ ชุมชน",
  timeline: [
    { label: "วัตถุดิบ", detail: "ข้าวเหนียว กข.6 · ภาคตะวันออกเฉียงเหนือ", status: "approved" },
    { label: "การตรวจสอบ", detail: "ข้อมูล mockup ณ วันที่ 15 มีนาคม 2026", status: "demo" },
    { label: "การบรรจุ", detail: "ThaiYo Sticky Rice Sato · ขนาด 330 ml", status: "approved" },
  ],
  originArea: { region: "ภาคตะวันออกเฉียงเหนือ", province: "จังหวัดร้อยเอ็ด", disclosure: "แสดงระดับภูมิภาคและจังหวัดเท่านั้น ไม่เปิดเผยพิกัดจริง" },
};

export function normalizeDemoCode(code: string) {
  return code.trim().toUpperCase().replace(/\s+/g, "-");
}

export function getDemoBatch(code: string): DemoBatch {
  const normalizedCode = normalizeDemoCode(code);
  return DEMO_BATCHES[normalizedCode] ?? { ...DEFAULT_BATCH, code: normalizedCode };
}
