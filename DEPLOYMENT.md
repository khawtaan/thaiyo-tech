# ThaiYo deployment status

อัปเดตล่าสุด: 2026-11-03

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
- Preview build ผ่านหลังใช้ GitHub noreply email เป็น commit author

## Deployment workflow

- Push ไป `main` จะ deploy Production ผ่าน Vercel
- Push ไป `preview` จะสร้าง Preview deployment
- ตรวจสอบผล deployment ได้จาก Vercel project `thaiyo-tech`

## Pending approval

การเผยแพร่จริงยังต้องได้รับการอนุมัติข้อความ Age Gate, Disclaimer และ product claims จากเจ้าของโครงการหรือที่ปรึกษากฎหมายก่อนใช้งานเชิงพาณิชย์
