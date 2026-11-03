# ThaiYo device review gate

ต้องตรวจสอบหน้านี้กับ viewport/อุปกรณ์หลายรูปแบบก่อนทุกครั้งที่จะ merge หรือ push ไป `main` เพื่อให้ Vercel deploy

สถานะรอบล่าสุด: Template — ต้องกรอกผลทุกครั้งก่อน release

## Required device matrix

- [ ] Mobile narrow: 320–375px
- [ ] Mobile standard: 390–430px
- [ ] Tablet portrait: 768px
- [ ] Tablet landscape: 1024px
- [ ] Desktop: 1280px ขึ้นไป
- [ ] Touch interaction บนอุปกรณ์จริง
- [ ] Keyboard navigation และ focus-visible
- [ ] Reduced motion
- [ ] Screen reader smoke check

## Required flows

- [ ] Landing → Age Gate → Main
- [ ] เปิด `/main` โดยไม่มี age cookie แล้วถูก redirect กลับ Landing
- [ ] Main → Traceability
- [ ] กรอก Code → Product Info
- [ ] `Scan QR (Demo)` → Product Info
- [ ] ตรวจสุ่มครบ 4 flavors
- [ ] ตรวจ product image ไม่ถูกตัดและไม่เห็นกระป๋องข้างเคียง
- [ ] ตรวจ radar chart และ table fallback
- [ ] ตรวจ taste description และ comments/Top like ของแต่ละ flavor
- [ ] ตรวจ demo states: `TY-DEMO-PENDING`, `TY-DEMO-RECALLED`, `TY-DEMO-EXPIRED`
- [ ] ตรวจ Disclaimer ก่อนและหลัง age gate

## Evidence required before Vercel

บันทึกวันที่, อุปกรณ์/viewport, browser, commit SHA และผล `pass/fail` ใน PR หรือ deployment note ก่อน merge ไป `main` ถ้ามีปัญหาให้หยุด deployment จนกว่าจะแก้และตรวจซ้ำ

```text
Date:
Commit:
Devices/browsers:
Flows checked:
Result:
Known issues:
Reviewer:
```
