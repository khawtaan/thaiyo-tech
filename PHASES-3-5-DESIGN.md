# ThaiYo Phase 3–5 Demo System Design

สถานะ: mockup/demo เท่านั้น — ไม่มี database, authentication หรือข้อมูล production

## Implementation status (2026-11-04)

Phase 3–5 demo pages are implemented. The interfaces below are design sketches, not exact source declarations. Actual factory data uses numeric steps 1–13 and a shared 21-day schedule. QR scanning is a button on `/traceability`, not a separate scan route. Unknown non-empty codes return a published sample batch. Flavor selection is randomized at entry; farm/factory snapshots are static. No database, authentication or IoT is implemented.

## เป้าหมายร่วม

ทำให้ผู้ชมเห็นภาพการเชื่อมโยงตั้งแต่ขวดสินค้า → traceability → ฟาร์ม → โรงงานหมัก โดยใช้ mock data ที่อ่านง่ายและเปลี่ยนเป็นข้อมูลจริงภายหลังได้โดยไม่ต้องเปลี่ยนหน้าจอหลัก

หลักการ:

- ข้อมูลทั้งหมดอยู่ในไฟล์ TypeScript แบบ read-only และ reset ได้ทุกครั้งที่ reload
- ไม่มีการบันทึก Code, scan history หรือข้อมูลเกษตรกรลง server
- UI ต้องแสดงคำว่า “Demo data” อย่างชัดเจน
- ห้ามสร้าง product claim, health claim หรือค่าการวิเคราะห์ที่ไม่มีแหล่งอนุมัติ
- ทุกหน้าต้องมี empty state, invalid state และข้อมูลที่ไม่มีการระบุ
- ใช้ interface เดียวสำหรับหน้าเว็บ และใช้ mock adapter เป็น implementation แรก

## โครงสร้าง routes สำหรับ demo

```text
/traceability
  ├─ /traceability?code=TY-2026-OR-001
  └─ /traceability/scan
/product-info/[code]
/smart-farm
/smart-factory
```

`/traceability` เป็นจุดเริ่มต้นสำหรับกรอก Code และเปิดกล้องจำลอง ส่วน `/product-info/[code]` เป็นหน้าปลายทางที่ QR Code จะพาไป

## Shared mock data interface

```ts
type BatchCode = string;

type ProductBatch = {
  code: BatchCode;
  batchNumber: string;
  productName: string;
  variant: string;
  status: "published" | "pending" | "recalled" | "not-found";
  rice?: { variety: string; region: string; area: string };
  flavor?: { name: string; note: string };
  sensory?: {
    scale: { min: number; max: number; label: string };
    dimensions: Array<{ key: string; label: string; value: number }>;
    evaluatedAt?: string;
  };
  production?: { packedAt?: string; facility?: string };
  disclosure: "demo" | "approved";
};

type TraceabilityRepository = {
  findByCode(code: BatchCode): ProductBatch | null;
};
```

`TraceabilityRepository` คือ seam ของระบบ ตัวหน้าจอจะรู้เพียงวิธีค้นหา batch และไม่รู้ว่า implementation อ่านจาก mock file หรือ API จริง ภายหลังสามารถเพิ่ม `ApiTraceabilityAdapter` ได้โดยไม่เปลี่ยนหน้า Product Info

## Phase 3 — Traceability และ Product Info

### Flow

1. ผู้ใช้กรอก Code หรือกด “Scan QR (Demo)”
2. ระบบ normalize Code และค้นหาจาก mock adapter
3. ถ้าพบและสถานะเป็น `published` ให้ไป `/product-info/[code]`
4. ถ้าไม่พบ แสดง Code ที่ค้นหา, สาเหตุ และปุ่มลองใหม่
5. ถ้าเป็น `pending` หรือ `recalled` แสดงสถานะที่ชัดเจนและไม่แสดงข้อมูลที่ไม่ควรเผยแพร่

### Product Info layout

- Header: ThaiYo, `Demo data`, Code และ Batch number
- Origin card: พันธุ์ข้าว, ภาค และพื้นที่ โดยใช้ “ไม่มีการระบุ” เมื่อไม่มีข้อมูล
- Flavor card: แสดงเฉพาะเมื่อ batch มี flavor data
- Production timeline: แหล่งวัตถุดิบ → การหมัก → การบรรจุ เฉพาะ event ที่อนุมัติให้แสดง
- Sensory radar: แสดง radar chart พร้อมตารางค่าทางเลือก, scale และวันที่ประเมิน
- Provenance note: ระบุว่าเป็นข้อมูลตัวอย่างและไม่ใช่เอกสารรับรองคุณภาพ

### Radar chart dimensions สำหรับ demo

ใช้เป็นมิติการสาธิตเท่านั้น ไม่ใช่ claim จนกว่าจะมีวิธีประเมินและผู้อนุมัติ:

- Aroma / กลิ่น
- Sweetness / ความหวาน
- Acidity / ความเปรี้ยว
- Body / น้ำหนักสัมผัส
- Rice character / เอกลักษณ์ข้าว
- Finish / รสคงค้าง

### Mock scanner

ไม่ต้องขอ permission กล้องใน demo รอบแรก ให้ปุ่ม “จำลองการสแกน” เลือก Code ตัวอย่าง 2–3 แบบ เช่น published, pending และ not-found การเปลี่ยนเป็นกล้องจริงภายหลังให้เพิ่ม adapter สำหรับ QR scanner ที่คืนค่าเป็น `BatchCode` เท่านั้น

## Phase 4 — Smart Farm dashboard (implemented mockup)

### เป้าหมาย

สาธิตมุมมองของฟาร์มและวัตถุดิบที่เชื่อมกับ batch โดยไม่รับข้อมูล sensor จริง

### Mock modules

- Farm selector: เลือกพื้นที่ตัวอย่าง
- KPI cards: พื้นที่, batch วัตถุดิบ, สถานะการเพาะปลูก และ data freshness
- Field cards: อุณหภูมิ, ความชื้นดิน, ปริมาณน้ำ และสถานะ sensor โดยติดป้าย `Simulated`
- Origin map: แผนที่แบบภาพประกอบหรือ block map ไม่ใช้พิกัดจริง
- Trend chart: กราฟย้อนหลังจาก array ใน memory
- Weather sample panel: แสดงแนวโน้มอากาศจำลองย้อนหลัง 2 วันและล่วงหน้า 3 วัน พร้อมระบุชัดว่าไม่ใช่พยากรณ์จากหน่วยงานทางการ

### Interface

```ts
type FarmSnapshot = {
  farmId: string;
  name: string;
  region: string;
  fields: Array<{ id: string; crop: string; status: string }>;
  metrics: Array<{ key: string; label: string; value: number; unit: string }>;
  alerts: Array<{ severity: "info" | "warning"; message: string }>;
  observedAt: string;
};
```

## Phase 5 — Smart Factory สำหรับโรงงานหมัก (TBD, mockup)

### เป้าหมาย

สาธิตการมองเห็นสถานะกระบวนการหมักและ batch event ของโรงงาน โดยไม่เชื่อมเครื่องจักรหรือเปิดเผยความลับทางการค้า

### Mock modules

- Factory overview: จำนวน batch ที่กำลังหมัก, รอตรวจ, พร้อมบรรจุ และหยุดชั่วคราว
- Batch process board: รับวัตถุดิบ → เตรียม → หมัก → ตรวจ → บรรจุ
- Process detail: อุณหภูมิ, เวลา, status และ event log ที่เป็นข้อมูลจำลอง
- Quality gate: แสดงสถานะ `Demo pass`, `Review required` หรือ `Blocked` โดยไม่อ้างว่าเป็นผลตรวจจริง
- Incident panel: จำลองการหยุด batch และการส่งต่อให้ผู้ตรวจสอบ

### Interface

```ts
type FactoryBatch = {
  batchNumber: string;
  product: string;
  stage: "prep" | "fermentation" | "quality" | "packing";
  status: "on-track" | "review" | "blocked";
  events: Array<{ at: string; label: string; status: string }>;
  metrics: Array<{ key: string; label: string; value: string; unit?: string }>;
};
```

## Suggested folder shape

```text
src/
  app/
    traceability/
    product-info/[code]/
    smart-farm/
    smart-factory/
  lib/
    demo-data/
      traceability.ts
      smart-farm.ts
      smart-factory.ts
    demo-repositories.ts
  components/
    demo-badge.tsx
    radar-chart.tsx
    status-card.tsx
```

เริ่มด้วย module ที่มี interface เล็ก: `findByCode`, `getFarmSnapshot`, `getFactoryBatches` ส่วนการแสดงผล, validation และ state ของหน้าจออยู่ใน implementation ของแต่ละ route การแยกนี้ทำให้ mock adapter ถูกแทนที่ด้วย API adapter ได้ในอนาคตโดยไม่กระจาย logic ไปทั่วหน้าเว็บ

## Demo acceptance criteria

- เปิดดู flow ได้โดยไม่ตั้งค่า environment variable หรือ database
- Farm/Factory ใช้ snapshots คงที่; Traceability สุ่ม flavor เมื่อเริ่ม flow
- กรอก Code ว่างเพื่อดู validation; Code ไม่รู้จักเปิด sample batch และรองรับ pending/recalled/expired
- หน้า Product Info แสดง radar chart พร้อม table fallback
- Smart Farm และ Smart Factory ใช้ป้าย `Demo data` และไม่สื่อว่าเป็นข้อมูลจริง
- ไม่มีข้อมูลส่วนบุคคล, พิกัดฟาร์มจริง, credentials หรือข้อมูลความลับของโรงงาน
- `npm run lint`, `npm run typecheck`, `npm test` และ `npm run build` ยังผ่าน
