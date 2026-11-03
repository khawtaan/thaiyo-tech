export type DemoFlavor = {
  id: string;
  name: string;
  note: string;
  taste: string;
  comments: Array<{ name: string; text: string; likes: number }>;
  tone: "gold" | "yellow" | "rose" | "green";
  profile: number[];
};

export const DEMO_FLAVORS: DemoFlavor[] = [
  { id: "original", name: "Original", note: "ต้นตำรับ นุ่มลึก และคงเอกลักษณ์ข้าวไทย", taste: "รสข้าวหมักนุ่มนวล มีความหวานบางๆ และสัมผัสอบอุ่นแบบต้นตำรับ", tone: "gold", profile: [4, 3, 2, 4, 5, 4], comments: [{ name: "Narin P.", text: "กลิ่นข้าวชัด นุ่มลึก และ finish อบอุ่นแบบต้นตำรับ", likes: 128 }, { name: "Ploy K.", text: "เป็นรสที่ดื่มแล้วได้ความรู้สึกของข้าวไทยชัดที่สุด", likes: 101 }, { name: "Krit T.", text: "เรียบง่ายแต่มีมิติ เหมาะกับการเริ่มลอง ThaiYo", likes: 76 }] },
  { id: "yuzu", name: "Yuzu", note: "สดใส หอมซิตรัส และมีปลายรสสะอาด", taste: "กลิ่นซิตรัสนำ สดชื่นด้วยความเปรี้ยวพอดี และจบสะอาด", tone: "yellow", profile: [5, 3, 4, 3, 3, 4], comments: [{ name: "Mali S.", text: "Yuzu สดชื่นมาก กลิ่นซิตรัสชัดและจบสะอาด", likes: 142 }, { name: "Beam R.", text: "ชอบความเปรี้ยวพอดี ทำให้รสเบาและดื่มง่าย", likes: 109 }, { name: "Fern J.", text: "หอมเหมือนเปิดกระป๋องแล้วได้กลิ่นผลไม้ทันที", likes: 88 }] },
  { id: "lychee", name: "Lychee", note: "หอมหวานละมุน และมีสัมผัสผลไม้", taste: "กลิ่นลิ้นจี่หอมหวาน เนื้อสัมผัสนุ่ม และมีผลไม้ชัดเจน", tone: "rose", profile: [4, 5, 2, 3, 2, 4], comments: [{ name: "Aom C.", text: "ลิ้นจี่หอมหวานละมุน กลิ่นผลไม้ชัดมาก", likes: 137 }, { name: "Mint W.", text: "เนื้อนุ่ม ดื่มง่าย และไม่กลบรสข้าวจนหมด", likes: 94 }, { name: "Tee N.", text: "เหมาะกับคนที่ชอบรสหวานหอมแบบผลไม้", likes: 81 }] },
  { id: "thai-herbal", name: "Thai Herbal", note: "กลิ่นอายสมุนไพรไทยและมิติที่ซับซ้อน", taste: "สมุนไพรไทยหอมชัด มีมิติของเครื่องเทศและรสคงค้างยาวขึ้น", tone: "green", profile: [5, 3, 3, 5, 4, 5], comments: [{ name: "Somchai V.", text: "กลิ่นสมุนไพรไทยชัด มีเครื่องเทศอุ่นๆ ตอนท้าย", likes: 151 }, { name: "Nok S.", text: "รสซับซ้อนกว่าที่คิด มี aftertaste ยาวและน่าสนใจ", likes: 116 }, { name: "Pim L.", text: "ได้กลิ่นสมุนไพรตั้งแต่คำแรก แต่ยังมีฐานข้าวอยู่", likes: 90 }] },
];

export function pickDemoFlavor() {
  return DEMO_FLAVORS[Math.floor(Math.random() * DEMO_FLAVORS.length)];
}

export function getDemoFlavor(id: string | null | undefined) {
  return DEMO_FLAVORS.find((flavor) => flavor.id === id) ?? DEMO_FLAVORS[0];
}
