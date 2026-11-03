export type FarmMetric = { key: string; label: string; value: string; unit: string; tone: "gold" | "green" | "blue" | "earth" };

export type FarmSnapshot = {
  farmId: string;
  name: string;
  region: string;
  province: string;
  mapPosition: { left: string; top: string };
  fields: Array<{ id: string; crop: string; status: string; area: string }>;
  metrics: FarmMetric[];
  trend: Array<{ label: string; value: number }>;
  weather: Array<{ day: string; date: string; icon: string; temperature: string; condition: string; rain: string }>;
  alerts: Array<{ severity: "info" | "warning"; message: string }>;
  observedAt: string;
};

export const DEMO_FARMS: FarmSnapshot[] = [
  {
    farmId: "FARM-ROI-01",
    name: "พื้นที่สาธิตระดับจังหวัดร้อยเอ็ด",
    region: "ภาคตะวันออกเฉียงเหนือ",
    province: "ร้อยเอ็ด",
    mapPosition: { left: "57%", top: "48%" },
    fields: [
      { id: "FIELD-A", crop: "ข้าวเหนียว กข.6", status: "กำลังเพาะปลูก", area: "12 ไร่" },
      { id: "FIELD-B", crop: "ข้าวเหนียว กข.6", status: "รอเก็บเกี่ยว", area: "8 ไร่" },
    ],
    metrics: [
      { key: "temperature", label: "อุณหภูมิอากาศ", value: "29", unit: "°C · Simulated", tone: "gold" },
      { key: "soil", label: "ความชื้นดิน", value: "64", unit: "% · Simulated", tone: "blue" },
      { key: "water", label: "ระดับน้ำ", value: "7.2", unit: "ซม. · Simulated", tone: "green" },
      { key: "sensors", label: "จุดข้อมูลจำลอง", value: "5 / 6", unit: "ตอบสนอง · Demo", tone: "earth" },
    ],
    trend: [{ label: "จันทร์", value: 58 }, { label: "อังคาร", value: 62 }, { label: "พุธ", value: 60 }, { label: "พฤหัสฯ", value: 67 }, { label: "ศุกร์", value: 64 }, { label: "เสาร์", value: 66 }, { label: "วันนี้", value: 64 }],
    weather: [
      { day: "ย้อนหลัง", date: "13 มี.ค.", icon: "☁", temperature: "28° / 22°", condition: "ครึ้มบางช่วง", rain: "ฝน 20%" },
      { day: "เมื่อวาน", date: "14 มี.ค.", icon: "☀", temperature: "30° / 23°", condition: "แดดอ่อน", rain: "ฝน 10%" },
      { day: "วันนี้", date: "15 มี.ค.", icon: "◐", temperature: "29° / 23°", condition: "เมฆสลับแดด", rain: "ฝน 30%" },
      { day: "พรุ่งนี้", date: "16 มี.ค.", icon: "☁", temperature: "30° / 24°", condition: "เมฆมาก", rain: "ฝน 35%" },
      { day: "ถัดไป", date: "17 มี.ค.", icon: "☀", temperature: "31° / 24°", condition: "แดดจัด", rain: "ฝน 15%" },
      { day: "ถัดไป +2", date: "18 มี.ค.", icon: "◐", temperature: "30° / 23°", condition: "เมฆสลับแดด", rain: "ฝน 25%" },
    ],
    alerts: [
      { severity: "warning", message: "FIELD-B: sensor ความชื้นดินไม่ส่งข้อมูล 18 นาที" },
      { severity: "info", message: "ข้อมูลชุดนี้เป็น Demo data และไม่ใช่คำแนะนำทางการเกษตร" },
    ],
    observedAt: "ข้อมูลตัวอย่าง ณ 15 มีนาคม 2026 · 09:30 น.",
  },
  {
    farmId: "FARM-UBN-02",
    name: "แปลงสาธิตอุบลราชธานี",
    region: "ภาคตะวันออกเฉียงเหนือ",
    province: "อุบลราชธานี",
    mapPosition: { left: "63%", top: "51%" },
    fields: [{ id: "FIELD-C", crop: "ข้าวเหนียว กข.6", status: "เตรียมแปลง", area: "16 ไร่" }],
    metrics: [
      { key: "temperature", label: "อุณหภูมิอากาศ", value: "31", unit: "°C · Simulated", tone: "gold" },
      { key: "soil", label: "ความชื้นดิน", value: "52", unit: "% · Simulated", tone: "blue" },
      { key: "water", label: "ระดับน้ำ", value: "5.8", unit: "ซม. · Simulated", tone: "green" },
      { key: "sensors", label: "จุดข้อมูลจำลอง", value: "3 / 3", unit: "ตอบสนอง · Demo", tone: "earth" },
    ],
    trend: [{ label: "จันทร์", value: 48 }, { label: "อังคาร", value: 51 }, { label: "พุธ", value: 49 }, { label: "พฤหัสฯ", value: 55 }, { label: "ศุกร์", value: 53 }, { label: "เสาร์", value: 57 }, { label: "วันนี้", value: 52 }],
    weather: [
      { day: "ย้อนหลัง", date: "13 มี.ค.", icon: "☀", temperature: "31° / 24°", condition: "แดดอ่อน", rain: "ฝน 10%" },
      { day: "เมื่อวาน", date: "14 มี.ค.", icon: "☁", temperature: "30° / 24°", condition: "เมฆมาก", rain: "ฝน 25%" },
      { day: "วันนี้", date: "15 มี.ค.", icon: "◐", temperature: "31° / 24°", condition: "เมฆสลับแดด", rain: "ฝน 20%" },
      { day: "พรุ่งนี้", date: "16 มี.ค.", icon: "☀", temperature: "32° / 25°", condition: "แดดจัด", rain: "ฝน 10%" },
      { day: "ถัดไป", date: "17 มี.ค.", icon: "☁", temperature: "31° / 25°", condition: "ครึ้มบางช่วง", rain: "ฝน 30%" },
      { day: "ถัดไป +2", date: "18 มี.ค.", icon: "☀", temperature: "32° / 25°", condition: "แดดอ่อน", rain: "ฝน 15%" },
    ],
    alerts: [{ severity: "info", message: "ไม่มี alert สำคัญในชุดข้อมูลตัวอย่างนี้" }],
    observedAt: "ข้อมูลตัวอย่าง ณ 15 มีนาคม 2026 · 09:30 น.",
  },
];
