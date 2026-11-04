# ThaiYo deployment status

อัปเดตล่าสุด: 2026-11-04

## Latest local release

Phase 5 is implemented and locally verified. Existing environment statuses below are historical; they do not confirm the latest working-tree release. After GitHub push, verify the new Vercel build and `/smart-factory` before marking this release deployed. Physical-device touch/Safari/screen reader checks are not claimed for this demo.

## Environments

| Environment | URL | Source | Status |
| --- | --- | --- | --- |
| Production | https://thaiyo.vercel.app | `main` | Validated |
| Preview | https://thaiyo-tech-git-preview-khawtaan.vercel.app | `preview` | Validated |
| Local | http://localhost:3000 | local development | Available when dev server is running |

## Verified flows

- Production และ Preview เปิด Landing page ได้
- Age Gate ยอมรับปี ค.ศ. 2000 และนำไป `/main`
- เปิด `/main` โดยไม่มี age cookie จะถูก redirect กลับ Landing page
- `/main` แสดง Company, Flavors และ Digital ครบ
- `/disclaimer` เปิดได้โดยตรงก่อนยืนยันอายุ
- Production domain แสดงสถานะ `Valid Configuration`
- Local/Preview build รองรับ `/traceability` และ `/product-info/[code]`
- Phase 3 mock flow: age gate → Main → Traceability → Code/Scan Demo → Product Info
- Product Info ใช้ local mock data เท่านั้น และไม่มี environment variable หรือ database dependency
- Mock batch states รองรับ published, pending, recalled และ expired
- Preview build ผ่านหลังใช้ GitHub noreply email เป็น commit author

## Deployment workflow

- ตรวจสอบ [DEVICE-REVIEW.md](./DEVICE-REVIEW.md) ให้ครบก่อน merge/push ทุกครั้ง
- Push ไป `main` จะ deploy Production ผ่าน Vercel หลัง device review ผ่านแล้วเท่านั้น
- Push ไป `preview` จะสร้าง Preview deployment
- ตรวจสอบผล deployment ได้จาก Vercel project `thaiyo-tech`

## Phase 3 deploy checklist

1. Run `npm test`, `npm run lint`, `npm run typecheck` และ `npm run build`
2. Push ไป `preview` เพื่อทดสอบ Traceability และ Product Info บน Preview URL
3. ตรวจสอบ age-gate redirect, mobile layout, random flavor, product image และ radar chart
4. ตรวจสอบ mock status pages ด้วย `TY-DEMO-PENDING`, `TY-DEMO-RECALLED` และ `TY-DEMO-EXPIRED`
5. ทำ [DEVICE-REVIEW.md](./DEVICE-REVIEW.md) ให้ครบทุกอุปกรณ์/viewport และเก็บ evidence
6. Merge/push ไป `main` เมื่อ device review และ demo content ผ่านการ review

## Outside demo scope

การเผยแพร่จริงยังต้องได้รับการอนุมัติข้อความ Age Gate, Disclaimer และ product claims จากเจ้าของโครงการหรือที่ปรึกษากฎหมายก่อนใช้งานเชิงพาณิชย์
