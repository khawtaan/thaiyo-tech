# ThaiYo Craft Sato — Project To-do List

> รายการนี้จัดทำให้กระชับเพื่อใช้เป็น checklist หลักของโครงการ โดยรายละเอียด Disclaimer อยู่ใน [PROJECT_BRIEF.md](./PROJECT_BRIEF.md)

## Security baseline

- [x] ติดตั้ง dependencies ด้วย `package-lock.json`
- [x] แก้ `minimatch` vulnerability ด้วย npm override `^11.0.1`
- [x] ตรวจสอบ production dependencies แล้วไม่พบ vulnerability
- [x] เพิ่ม security headers: `nosniff`, `Referrer-Policy`, `X-Frame-Options` และ `Permissions-Policy`
- [x] ไม่ใช้ `npm audit fix --force` เพื่อป้องกันการเปลี่ยน major version โดยไม่ตั้งใจ
- [x] ตรวจสอบผล `npm audit` ซ้ำใน CI/Vercel เมื่อ network registry พร้อมใช้งาน
- [x] กำหนด device review gate ที่ต้องผ่านก่อนทุก Vercel deployment

## Phase 1 — Landing page, age gate และ Disclaimer

### Project setup

- [x] สร้าง Next.js App Router project ด้วย TypeScript
- [x] ติดตั้งและตั้งค่า Tailwind CSS
- [x] ตั้งค่า Git และเชื่อมต่อ GitHub repository บน branch `main`
- [x] แยก Environment: Development, Preview และ Production
- [x] ตั้งค่า metadata, provisional favicon จาก ThaiYo logo, `robots.txt` และ security headers

### Theme from reference image

- [x] ใช้ [THEME.md](./THEME.md) เป็น design baseline
- [x] ใช้ Modern Luxury principles: editorial hierarchy, quiet confidence และ controlled asymmetry
- [x] สร้าง color tokens: ivory, rice-gold, earth brown และ ink black
- [x] ใช้ 12-column grid, generous whitespace และ max-width content system
- [x] กำหนด typography แยก display, Thai body และ script accent
- [x] สร้าง component states สำหรับปุ่ม, card, form, navigation และ divider
- [x] เพิ่ม premium motion พร้อมรองรับ `prefers-reduced-motion`
- [x] เลือกและตรวจสอบฟอนต์ที่รองรับทั้งภาษาไทยและอังกฤษ
- [x] สร้าง hero composition ให้มี wordmark, rice imagery, gold accent และ product focus
- [x] ตรวจสอบ contrast และ readability บนภาพพื้นหลัง
- [x] ตรวจสอบ responsive crop ของภาพข้าวและสินค้า

### Age gate

- [x] ออกแบบหน้าแรกสำหรับ age verification
- [x] เพิ่มช่องกรอกปีเกิด ค.ศ. และ พ.ศ.
- [x] ตรวจสอบว่าปีทั้งสองช่องเป็นตัวเลขและตรงกัน (`พ.ศ. = ค.ศ. + 543`)
- [x] กำหนดและยืนยันอายุขั้นต่ำตามกฎหมายไทยก่อนเขียน validation ถาวร
- [x] แสดงข้อความผิดพลาดสำหรับข้อมูลไม่ครบ, ปีไม่ตรงกัน และอายุต่ำกว่าเกณฑ์
- [x] ป้องกันการเข้าถึงหน้า Product ก่อนผ่าน age gate
- [x] กำหนดวิธีจดจำสถานะการยืนยันอายุและระยะเวลาที่เหมาะสม
- [x] ตรวจโครงสร้าง accessibility, mobile browser layout และ fallback กรณีปิด JavaScript
  - [x] ตรวจสอบชื่อฟิลด์และ semantic focus ด้วย browser accessibility snapshot
  - [x] ตรวจสอบ focus-visible ของช่องกรอกปีและปุ่มยืนยัน
  - [x] เพิ่มข้อความ fallback เมื่อปิด JavaScript พร้อมคง route guard ของ `/main`
  - [x] ทดสอบการปิด JavaScript ใน browser จริง

### Disclaimer page

- [x] สร้าง route `/disclaimer`
- [x] ใส่เนื้อหาภาษาไทยจาก [info/disclaimer.txt](./info/disclaimer.txt)
- [x] จัดโครงสร้างเนื้อหาเป็น 7 หัวข้อให้อ่านง่าย
- [x] ข้ามการเพิ่มภาษาอังกฤษตามขอบเขตปัจจุบัน
- [x] เพิ่มข้อมูลอายุขั้นต่ำ, Responsible Drinking, บริษัท, ช่องทางติดต่อ และวันที่มีผล โดยระบุช่องทางติดต่อว่ายังไม่มีข้อมูลทางการ
- [x] ตรวจสอบข้อความเกี่ยวกับ Privacy, Cookies, Analytics และ Third-party services
- [x] ทำให้หน้า Disclaimer เข้าถึงได้แม้ยังไม่ผ่าน age gate
- [x] จัดทำ Disclaimer สำหรับขอบเขต demo; การอนุมัติเชิงพาณิชย์อยู่นอกขอบเขต

### Phase 1 release

- [x] ตรวจสอบ typecheck, lint และ production build
- [x] เพิ่ม unit tests สำหรับการแปลงปีและคำนวณอายุ
- [x] เพิ่ม browser test สำหรับ flow: เปิดเว็บ → กรอกอายุ → ผ่าน/ไม่ผ่าน → ดู Disclaimer
- [x] ตรวจสอบ accessibility, contrast, focus state และ reduced motion ด้วย browser จริง
- [x] ทดสอบ Vercel Preview deployment
- [x] ตรวจสอบ production build และโดเมนจริง

### Phase 1 next actions

1. [x] เปิด local server ด้วย `npm run dev` และตรวจสอบ Landing page ด้วยตนเอง
2. [x] ทดสอบปีตัวอย่างที่ถูกต้อง: ค.ศ. 2000 / พ.ศ. 2543
3. [x] ทดสอบปีไม่ตรงกัน, ปีอนาคต และอายุต่ำกว่า 20 ปี
4. [x] รองรับการกรอกปีเกิดเพียง ค.ศ. หรือ พ.ศ. อย่างใดอย่างหนึ่ง
5. [x] ทดสอบหน้า `/disclaimer` ก่อนและหลังยืนยันอายุ
6. [x] ตรวจสอบการแสดงผลบน mobile, tablet และ desktop
7. [x] จัดเตรียมข้อความ Age Gate และ Disclaimer สำหรับ demo
8. [x] เชื่อม Git repository กับ Vercel Preview
9. [x] ทำ browser test สำหรับ Landing, Age Gate และ Disclaimer
10. [x] บันทึก Production deployment ของ demo รุ่นก่อนหน้า

## Phase 2 — ThaiYo product showcase

### Content and assets

- [x] รับโลโก้, ภาพขวด, ภาพบรรจุภัณฑ์ และภาพ lifestyle พร้อมอนุมัติสิทธิ์การใช้งาน
- [x] รับข้อมูลสินค้า: ไม่มีการระบุส่วนผสม, แหล่งผลิต, ABV, ปริมาตร หรือ variants
- [x] รับเรื่องราวแบรนด์และกระบวนการผลิต: ไม่มีการระบุรายละเอียดเพิ่มเติม
- [x] รับข้อมูลรสชาติและ serving suggestion: ไม่มีการระบุรายละเอียดเพิ่มเติม
- [x] ตรวจสอบสิทธิ์การใช้งานภาพและฟอนต์แล้ว

### Design and implementation

- [x] กำหนด visual direction จาก asset ที่มีอยู่และ Theme baseline; รอปรับอีกครั้งเมื่อได้รับ packaging จริง
- [x] สร้าง design tokens สำหรับสี, typography, spacing และ motion
- [x] สร้าง route `/main`
- [x] ทำ Hero section และ product photography layout
- [x] ปรับ Hero เป็นภาพบรรยากาศนาไทยและการหมักสาโท ให้สอดคล้องกับ Mood & Tone
- [x] เพิ่ม Company, Mission, Vision และ Core Values
- [x] เพิ่ม dynamic scrollytelling ให้ Company section พร้อม graceful fallback บน mobile
- [x] เพิ่ม Flavors: Original, Yuzu, Lychee และ Thai Herbal
- [x] ย้ายภาพชุดสินค้าไปไว้ใน Flavors และทำ Flavor section เป็น dynamic story layout
- [x] เพิ่ม Digital Brand Experience, Digital Traceability และ Digital Smart Farming
- [x] ขยายเนื้อหา Digital และเพิ่ม visual markers แบบ lightweight โดยไม่เพิ่มภาพเกินจำเป็น
- [x] เพิ่ม motion แบบ subtle ให้ Hero และปรับ logo treatment ให้สอดคล้องทั้งเว็บไซต์
- [x] เพิ่มลิงก์ Disclaimer และ navigation ระหว่าง sections
- [x] ทำรูปแบบ header navigation ให้สอดคล้องกันทุกลิงก์ รวม Disclaimer
- [x] ปรับการ blend พื้นหลังโลโก้ให้กลมกลืนกับหน้าเว็บ
- [x] ทำ responsive layout สำหรับ mobile, tablet และ desktop
- [x] เพิ่ม optimized images ด้วย Next.js Image
- [x] เพิ่มปุ่ม Back to top ใน Landing, Main และ Disclaimer สำหรับหน้าที่มีการ scroll

### Phase 2 release

- [x] ตรวจสอบ claims ทุกข้อความกับข้อมูลที่อนุมัติแล้ว
- [x] ตรวจสอบการเข้าถึง `/main` ต้องผ่าน age gate
- [x] ทดสอบ performance, SEO, accessibility และ social sharing metadata
  - [x] ตรวจสอบ route structure, image alt text, accessibility snapshot และ metadata
  - [x] ตรวจสอบ page title, description, robots, Open Graph และ Twitter metadata บน Production
  - [x] ตรวจสอบ Production navigation, named interactive controls และ image completeness
  - [x] ตรวจสอบ mobile viewport 390px และไม่พบ horizontal overflow
  - [x] เก็บ baseline Production บน mobile: DOMContentLoaded ~1.03s, load ~1.40s, transfer ~74KB
- [x] ทดสอบ Vercel Preview และ Production deployment
- [x] เพิ่ม [device review gate](./DEVICE-REVIEW.md) สำหรับการตรวจอุปกรณ์อื่นก่อน deploy

## Phase 3 — Traceability และ Product Info

### Purpose

สร้างหน้า Traceability ที่ผู้ใช้กรอก Code จากขวดหรือสแกน QR Code แล้วเข้าสู่หน้า Product Info ของ batch ที่เกี่ยวข้อง โดยแสดงข้อมูลตามที่ได้รับการอนุมัติและตรวจสอบย้อนกลับได้

### Traceability entry point

- [x] รองรับการกรอก Code จากขวดด้วยตนเองใน mockup
- [x] รองรับการสแกน QR Code แบบจำลองด้วยปุ่ม `Scan QR (Demo)`; ยังไม่เปิดกล้องจริง
- [x] ทำให้ QR Code demo ชี้ไปยัง URL ที่มีรหัส batch และมี mock code states
- [x] แสดงสถานะสำหรับ Code ที่หมดอายุ, ถูกยกเลิก หรือยังไม่เผยแพร่ใน mockup
- [x] รองรับการเปิดหน้า Product Info โดยตรงจากลิงก์ QR Code
- [x] ป้องกันการแก้ไขข้อมูล batch จากฝั่งผู้ใช้ด้วย read-only mock repository

### Product Info

- [x] แสดง Batch number แบบ demo
- [x] แสดงวัตถุดิบหลักและพันธุ์ข้าวใน mockup: ข้าวเหนียว กข.6
- [x] แสดงแหล่งที่มาของข้าวใน mockup: ภาคตะวันออกเฉียงเหนือ / จังหวัดร้อยเอ็ด
- [x] แสดงรสชาติเสริมของแต่ละ variant โดยสุ่ม 1 จาก 4 รสชาติของ Main page
- [x] เพิ่มภาพ Product ของแต่ละรสจาก asset ชุดสินค้า
- [x] เพิ่มคำอธิบาย Taste และตัวอย่าง Comment พร้อม Top like ที่สอดคล้องกับแต่ละรสชาติ
- [x] แสดงข้อมูลการผลิตแบบ demo โดยไม่เปิดเผยข้อมูลจริงของโรงงาน
- [x] แสดงข้อความแจ้งว่าไม่มีข้อมูลเมื่อ field ใดไม่มีการระบุ แทนการเดาข้อมูล
- [x] รองรับภาพหรือสื่อประกอบที่ผ่านการอนุมัติสิทธิ์การใช้งานแล้ว

### Sensory radar chart

- [x] สร้างกราฟเรดาร์สำหรับข้อมูล sensory แบบ demo พร้อมปรับ contrast และขนาดให้อ่านง่าย
- [x] กำหนดมิติ demo: กลิ่น, ความหวาน, ความเปรี้ยว, body, character ของข้าว และ aftertaste
- [x] แสดง scale 1–5 และคำอธิบายว่าเป็นข้อมูลจำลอง
- [x] ใช้ข้อความกำกับและตารางข้อมูลเป็นทางเลือก เพื่อให้เข้าถึงได้โดยไม่ต้องพึ่งกราฟเพียงอย่างเดียว
- [x] ห้ามแสดงค่า sensory หรือ health/product claims ที่ยังไม่ได้รับการตรวจสอบ

### Phase 3 planning and acceptance

- [x] บันทึกขอบเขตข้อมูลที่อนุมัติให้เปิดเผยและสถานะเจ้าของข้อมูล/รอบแก้ไขเป็น TBD ไว้ใน [Phase 3 Data Dictionary](./PHASE3-DATA-DICTIONARY.md)
- [x] จัด workshop เพื่อยืนยัน data dictionary, เจ้าของข้อมูล และรอบการอัปเดต batch — บันทึกใน [Phase 3 Governance](./PHASE3-GOVERNANCE.md)
- [x] เลือกวิธีจัดการข้อมูลสำหรับ demo: versioned local content ใน memory โดยไม่ใช้ database
- [x] กำหนดสิทธิ์ผู้ดูแล, audit trail, การยกเลิก batch และกระบวนการแก้ไขข้อมูล — กำหนดเป็น mock workflow
- [x] กำหนดข้อกำหนดด้านกฎหมาย, Privacy, Cookie และ Analytics สำหรับ QR/Traceability
- [x] กำหนด success metrics เช่น scan success rate, code-not-found rate และเวลาที่ใช้จนเห็นข้อมูล
- [x] สร้าง technical design และ data interface สำหรับ mock adapter
- [x] เพิ่ม unit tests สำหรับการ normalize Code และ mock batch states
- [x] บันทึก responsive device review สำหรับ manual code, QR scan, mobile และ desktop
- [x] สร้าง backlog และจัดลำดับความสำคัญใน [Phase 3–5 Backlog](./PHASE3-5-BACKLOG.md)
- [x] จัดทำ [Phase 3–5 demo system design](./PHASES-3-5-DESIGN.md) โดยไม่ใช้ database

### Ideas for later consideration

- [x] แสดง timeline ของ batch ตั้งแต่วัตถุดิบจนถึงการบรรจุ — mock events สำหรับ batch ที่เผยแพร่
- [x] แสดงแผนที่แหล่งที่มาของข้าวในระดับพื้นที่ที่ไม่เปิดเผยข้อมูลละเอียดเกินจำเป็น — แสดงภาค/จังหวัด ไม่ใช้พิกัดจริง

## Phase 4 — Smart Farm dashboard (mockup)

- [x] กำหนดเป้าหมายผู้ใช้และคำถามทางธุรกิจของ dashboard — mockup สำหรับทีมแบรนด์/ผู้ดูแลวัตถุดิบ
- [x] ระบุแหล่งข้อมูลฟาร์มและ sensor ที่จะเชื่อมต่อ — จำลองด้วยข้อมูลใน memory; ยังไม่เชื่อมต่อ sensor จริง
- [x] กำหนดตัวชี้วัด เช่น สภาพแวดล้อม, น้ำ, ดิน, ผลผลิต และสถานะการเพาะปลูก — แสดง KPI และ trend จำลอง
- [x] กำหนดสิทธิ์การเข้าถึงข้อมูลเกษตรกรและข้อมูลพื้นที่ — mockup แสดงระดับจังหวัด ไม่มีพิกัดและไม่มี authentication
- [x] สร้าง dashboard และ weather sample จำลอง; export/report อยู่นอกขอบเขต demo

## Phase 5 — Smart Factory สำหรับโรงงานหมัก (mockup/demo — complete)

ขอบเขตที่เสร็จแล้วคือหน้าเว็บสาธิต `/smart-factory` ใช้ข้อมูลจำลองใน memory ไม่เชื่อมต่อเครื่องจักร, sensor หรือฐานข้อมูลจริง

- [x] กำหนดขอบเขตข้อมูลสำหรับ demo — แสดงกระบวนการผลิต 13 ขั้นตอน, ข้อมูล batch, ค่า sensor และสถานะ QC พร้อมป้าย Demo data; ไม่ใช้ข้อมูลลับของโรงงานจริง
- [x] สร้าง isometric factory map จากภาพโรงงาน แสดงครบ 7 โซน A–G — รับข้าว/โกดัง, ครัวนึ่งข้าว, ถังหมัก, QC Lab, แยกกาก/ปรับสูตร, บรรจุ/ทำให้คงตัว และพักสินค้ารอส่ง
- [x] วาง sensor overlay ครบ 13 จุดตามขั้นตอนและตำแหน่งห้อง — คลิกดูค่าและสถานะได้ พร้อม animation, สถานะ Online/Attention และรองรับ reduced motion
- [x] ปรับสัดส่วนภาพโรงงานให้แสดงครบโดยไม่ครอป และให้ตำแหน่ง sensor อ้างอิงภาพเดียวกันเมื่อเปลี่ยนขนาดหน้าจอ
- [x] สร้าง batch selector สำหรับ TY-2603-018 ThaiYo Original และ TY-2603-017 ThaiYo Yuzu — ใช้โครงสร้าง sensor และกระบวนการเดียวกัน โดยมีค่าและสถานะเฉพาะ batch
- [x] แสดง KPI ภาพรวมโรงงานและรายละเอียด batch — ความคืบหน้า, ปริมาณจำลอง, ผู้ดูแล, จุดตรวจถัดไป และค่า sensor เช่น อุณหภูมิ, ความชื้น, pH และอัตราการไหล; ปริมาณเป็นตัวอย่าง ไม่ใช่การคำนวณ yield จริง
- [x] สร้าง Gantt chart แผน 21 วันตามภาพอ้างอิง — เตรียมข้าววันที่ 1–2, หมักและ QC รายวันวันที่ 2–14, แยกกากวันที่ 15, พักสูตรวันที่ 15–16, ทำให้คงตัววันที่ 16, บรรจุวันที่ 17, QC/กักสินค้าวันที่ 17–21 และจุดอนุมัติวันที่ 21
- [x] ปรับลำดับขั้นตอน 9 เป็นทำให้คงตัวและตรวจ QC ก่อนบรรจุ และขั้นตอน 10 เป็นบรรจุ ปิดกระป๋อง และตรวจตะเข็บ พร้อมสีสัญลักษณ์ Modern โทนหม่น 5 ประเภทที่ตรงกันทั้งตารางและคำอธิบาย
- [x] แสดงขั้นตอนปัจจุบันของ batch ใน Gantt และ event log จำลอง — เป็นหน้าติดตามแบบ read-only ไม่ใช่ audit trail ที่จัดเก็บถาวรหรือระบบอนุมัติจริง
- [x] เพิ่มลิงก์ Smart Factory จากหน้า Main และตรวจลิงก์หลัก Traceability, Smart Farm, Smart Factory, Disclaimer รวมถึง section Company/Flavors/Digital
- [x] ตรวจ responsive ผ่าน browser จำลองที่ความกว้าง 375, 768 และ 1440 px — หน้า Main/Factory ไม่ล้นแนวนอน, เลือก batch และคลิก sensor ได้; Gantt เลื่อนแนวนอนภายในกรอบได้
- [x] ตรวจ typecheck, lint, unit tests เดิม 11 รายการ และ production build ผ่าน

งานนอกขอบเขต demo สำหรับการเชื่อมต่อระบบจริง: การอนุมัติข้อมูลที่เปิดเผยได้จากเจ้าของโรงงาน, authentication/role-based access, audit trail ถาวร, การแยก public/private, ข้อกำหนดความปลอดภัยและความลับทางการค้า, integration กับเครื่องจักร/IoT, technical design และ pilot scope ของระบบจริง รวมถึงการทดสอบบนอุปกรณ์จริงและ Safari/iOS

## Blockers / ข้อมูลที่ต้องได้รับ

- [x] อายุขั้นต่ำที่ได้รับการยืนยันทางกฎหมาย: 20 ปีบริบูรณ์
- [x] Disclaimer ฉบับภาษาไทยอนุมัติ; ข้ามฉบับภาษาอังกฤษตามขอบเขตปัจจุบัน
- [x] ชื่อนิติบุคคลและข้อมูลติดต่อ: ไม่มีการระบุรายละเอียด
- [x] โลโก้และภาพผลิตภัณฑ์ได้รับการอนุมัติ
- [x] ข้อมูลสินค้าและ claims ที่อนุมัติ: ไม่มีการระบุรายละเอียดเพิ่มเติม
- [x] โดเมนเว็บไซต์: ใช้ Vercel เป็นหลักในระยะแรก
- [x] นโยบาย Analytics, Cookies และ Privacy ผ่านการตรวจสอบแล้ว

## Definition of done

- [x] ผ่าน type check, lint และ production build
- [x] ผ่าน tests ที่เกี่ยวข้อง
- [x] ผ่าน responsive browser review และตรวจ semantic controls; ไม่ใช่การรับรอง accessibility บนอุปกรณ์จริง
- [x] ระบุข้อมูลจำลองและขอบเขต demo; ไม่รับรองการอนุมัติทางกฎหมายสำหรับใช้งานเชิงพาณิชย์
- [x] มี Preview deployment สำหรับรุ่นก่อนหน้า; Phase 5 ต้องตรวจหลัง push รอบนี้
- [x] มี Production deployment สำหรับรุ่นก่อนหน้า; Phase 5 ต้องตรวจหลัง push รอบนี้
- [x] อัปเดตสถานะงานและเอกสารประกอบให้ตรงกับ implementation จริง

