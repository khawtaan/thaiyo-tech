# Phase 3–5 Backlog

สถานะปัจจุบัน: mockup/demo เท่านั้น — ไม่มี database และยังไม่เชื่อมข้อมูลจริง

## Now — ทำต่อได้โดยไม่ต้องรอระบบจริง

1. รักษา Traceability/Product Info ให้ใช้ข้อมูล mock แบบ read-only และแสดง `Demo data` ชัดเจน
2. รักษา responsive review สำหรับ manual code, QR demo, mobile และ desktop
3. ตรวจสอบ regression ด้วย `npm test`, `npm run lint`, `npm run typecheck` และ `npm run build` ก่อน deploy
4. เก็บ asset ที่อนุมัติแล้วและ mapping ของ flavor ให้ตรงกับ [Phase 3 Data Dictionary](./PHASE3-DATA-DICTIONARY.md)

## Next — รอการกำหนดรายละเอียดจากเจ้าของโครงการ

1. กำหนด data owner ราย field และรอบการแก้ไข batch
2. กำหนดสิทธิ์ผู้ดูแล, audit trail และ workflow การยกเลิก/แก้ไข batch
3. กำหนด Privacy, Cookie และ Analytics สำหรับ QR/Traceability
4. กำหนด success metrics เช่น scan success rate, code-not-found rate และเวลาจนเห็นข้อมูล
5. ยืนยันข้อมูลที่อนุญาตให้แสดงใน timeline, แผนที่แหล่งที่มา และเอกสารรับรอง

## TBD — Phase 4 Smart Farm

- ผู้ใช้หลักและคำถามทางธุรกิจของ dashboard
- แหล่งข้อมูลฟาร์มและ sensor
- KPI, alert และ export/report workflow
- ระดับความละเอียดของข้อมูลพื้นที่และสิทธิ์การเข้าถึง

## TBD — Phase 5 Smart Factory

- ขอบเขตข้อมูลกระบวนการหมักที่เปิดเผยได้
- เครื่องจักร, sensor และ batch event ที่ต้องจำลอง
- KPI, quality gate, role-based dashboard และ audit trail
- การแยกข้อมูล public/private และข้อกำหนดความลับทางการค้า

## Definition of ready สำหรับงานถัดไป

- มี owner หรือผู้อนุมัติของข้อมูลที่เกี่ยวข้อง
- ระบุว่าเป็นข้อมูล demo หรือข้อมูลจริง
- ระบุข้อมูลที่เปิดเผยได้และข้อมูลที่ห้ามเปิดเผย
- มี acceptance criteria และอุปกรณ์ที่ต้องตรวจสอบ
