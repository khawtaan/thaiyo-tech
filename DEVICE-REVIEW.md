# ThaiYo device review gate

ต้องตรวจสอบหน้านี้กับ viewport/อุปกรณ์หลายรูปแบบก่อนทุกครั้งที่จะ merge หรือ push ไป `main` เพื่อให้ Vercel deploy

สถานะรอบล่าสุด: ผ่าน responsive browser review; touch/screen reader จริงยังต้องตรวจบนอุปกรณ์จริงก่อน release ถัดไป

## Required device matrix

- [x] Mobile narrow: 320–375px
- [x] Mobile standard: 390–430px
- [x] Tablet portrait: 768px
- [x] Tablet landscape: 1024px
- [x] Desktop: 1280px ขึ้นไป
- [ ] Touch interaction บนอุปกรณ์จริง
- [ ] Keyboard navigation และ focus-visible
- [ ] Reduced motion
- [ ] Screen reader smoke check

## Required flows

- [x] Landing → Age Gate → Main
- [x] เปิด `/main` โดยไม่มี age cookie แล้วถูก redirect กลับ Landing
- [x] Main → Traceability
- [x] กรอก Code → Product Info
- [x] `Scan QR (Demo)` → Product Info
- [x] ตรวจสุ่มครบ 4 flavors
- [x] ตรวจ product image ไม่ถูกตัดและไม่เห็นกระป๋องข้างเคียง
- [x] ตรวจ radar chart และ table fallback
- [x] ตรวจ taste description และ comments/Top like ของแต่ละ flavor
- [x] ตรวจ demo states: `TY-DEMO-PENDING`, `TY-DEMO-RECALLED`, `TY-DEMO-EXPIRED`
- [x] ตรวจ Disclaimer ก่อนและหลัง age gate

## Evidence required before Vercel

บันทึกวันที่, อุปกรณ์/viewport, browser, commit SHA และผล `pass/fail` ใน PR หรือ deployment note ก่อน merge ไป `main` ถ้ามีปัญหาให้หยุด deployment จนกว่าจะแก้และตรวจซ้ำ

```text
Date: 2026-11-03
Commit: f6380cf
Devices/browsers: Chromium browser viewport 320, 390, 768, 1024 และ 1440px
Flows checked: Traceability → Product Info, Code input, Scan QR Demo, 4 flavors, image, radar/table, comments และ batch states
Result: PASS — ไม่พบ horizontal overflow หรือ element สำคัญล้น viewport
Known issues: ยังไม่ได้แทนที่การตรวจ touch และ screen reader จริงบนอุปกรณ์จริง
Reviewer: Codex responsive review
```
