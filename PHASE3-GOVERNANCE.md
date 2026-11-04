# Phase 3 Governance and Acceptance Record

สถานะ: อนุมัติสำหรับ mockup/demo — ยังไม่มี database, authentication หรือระบบ production

## 1. Workshop outcome

วันที่บันทึก: 2026-11-04

ข้อสรุป:

- Data dictionary ใช้ [PHASE3-DATA-DICTIONARY.md](./PHASE3-DATA-DICTIONARY.md) เป็นเอกสารอ้างอิงหลัก
- ข้อมูลในขอบเขต demo เปิดเผยได้ทั้งหมด และอนุมัติการเผยแพร่แล้ว
- การแก้ไขข้อมูลยังไม่มีกำหนดรอบตายตัว ให้แก้เมื่อมีการอนุมัติข้อมูลชุดใหม่
- บุคคลจริงของผู้รับผิดชอบยังไม่ระบุ แต่กำหนด owner เป็น role เพื่อใช้เป็น interface ในอนาคต

| ข้อมูล | Owner role | Reviewer role | รอบอัปเดต |
| --- | --- | --- | --- |
| Batch และสถานะการผลิต | Production | Quality | เมื่อมี batch ใหม่หรือสถานะเปลี่ยน |
| พันธุ์ข้าวและแหล่งที่มา | Farm/Procurement | Production | เมื่อข้อมูลแหล่งที่มาเปลี่ยน |
| Flavor, taste note และ comment demo | Brand/Product | Legal/Content | เมื่อ content ได้รับอนุมัติ |
| Sensory profile | Quality | Legal/Content | เมื่อมีผลประเมินที่อนุมัติ |
| ภาพ โลโก้ และสื่อประกอบ | Brand/Marketing | Legal/Content | เมื่อมี asset ชุดใหม่ |

## 2. Admin access, audit trail และการแก้ไขข้อมูล

ขอบเขต demo:

- ไม่มีหน้าผู้ดูแลและไม่มีการแก้ไขข้อมูลจากผู้ใช้ปลายทาง
- mock repository เป็น read-only และข้อมูล reset ได้เมื่อ reload
- บทบาทที่ใช้เป็นแบบจำลอง: `Production`, `Farm/Procurement`, `Quality`, `Brand/Product`, `Legal/Content`
- การยกเลิก batch ต้องได้รับการยืนยันจาก `Production` และ `Quality` ก่อนเปลี่ยนสถานะเป็น `recalled`
- การแก้ไขข้อมูลต้องสร้าง content revision ใหม่ ไม่แก้ทับข้อมูลเดิม และต้องผ่าน reviewer ของ field นั้น
- audit trail ที่ต้องมีเมื่อเชื่อมระบบจริง: ผู้แก้ไข, เวลา, field เดิม, field ใหม่, เหตุผล และผู้อนุมัติ

## 3. Legal, Privacy, Cookie และ Analytics

- QR และ Code ใช้เพื่อเปิดข้อมูล batch demo เท่านั้น ไม่ใช้ยืนยันตัวบุคคล
- ไม่เก็บชื่อ อีเมล เบอร์โทร ตำแหน่ง หรือ scan history ของผู้ใช้
- Cookie ที่ใช้มีเฉพาะสถานะ age gate แบบจำเป็นต่อการนำทาง และไม่มี third-party tracking cookie
- ยังไม่เปิดใช้ Analytics ใน demo; หากเปิดใช้ภายหลังต้องเก็บเฉพาะข้อมูลรวมและแจ้งใน Disclaimer/Privacy notice
- ห้ามส่ง Code หรือข้อมูล batch ไปยัง third-party analytics โดยไม่ผ่านการอนุมัติ
- ข้อมูล public ต้องผ่านการอนุมัติด้านเนื้อหาและสิทธิ์การใช้ภาพก่อนเผยแพร่
- Sensory profile ต้องระบุว่าเป็น demo และห้ามนำเสนอเป็น health claim หรือผลตรวจคุณภาพจริง

## 4. Success metrics และ acceptance criteria

| Metric | นิยาม | เกณฑ์ผ่านสำหรับ demo |
| --- | --- | --- |
| Scan/manual success rate | สัดส่วนการกด Scan Demo หรือกรอก Code ตัวอย่างแล้วไปถึง Product Info | 100% สำหรับ code ตัวอย่างที่กำหนด |
| Code-not-found rate | สัดส่วน Code ว่างต้องแสดง validation; Code อื่นที่ไม่ระบุใช้ published sample batch | demo เปิดรับรหัสที่ไม่ว่าง ไม่ใช่ระบบตรวจสอบของแท้ |
| Published-state safety | Code ที่เป็น pending/recalled ต้องไม่แสดงข้อมูลเผยแพร่เกินสถานะ | 0 กรณีหลุดไปหน้า Product Info แบบ published |
| Time to information | เวลาจาก submit/scan จนเห็น heading ของ Product Info | ไม่เกิน 2 วินาทีใน local/preview บนอุปกรณ์เป้าหมาย |
| Responsive success | หน้า Traceability และ Product Info ใช้งานได้โดยไม่เกิด horizontal overflow | ผ่านที่ 320, 390, 768, 1024 และ 1440px |
| Accessibility fallback | Radar chart มี table fallback และ controls ใช้ keyboard ได้ | ผ่านทุกหน้าที่เกี่ยวข้อง |

## Acceptance result

- [x] Data dictionary, owner role และรอบอัปเดตถูกบันทึก
- [x] Access, audit trail, recall และ correction workflow ถูกกำหนดสำหรับ mockup
- [x] Legal, Privacy, Cookie และ Analytics baseline ถูกกำหนด
- [x] Success metrics และเกณฑ์ผ่านถูกกำหนด
Production authentication, database, real audit trail และ analytics implementation ไม่ได้ทำและอยู่นอกขอบเขต demo
