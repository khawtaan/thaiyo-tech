# ThaiYo Craft Sato — Project To-do List

> รายการนี้จัดทำให้กระชับเพื่อใช้เป็น checklist หลักของโครงการ โดยรายละเอียด Disclaimer อยู่ใน [PROJECT_BRIEF.md](./PROJECT_BRIEF.md)

## Security baseline

- [x] ติดตั้ง dependencies ด้วย `package-lock.json`
- [x] แก้ `minimatch` vulnerability ด้วย npm override `^11.0.1`
- [x] ตรวจสอบ production dependencies แล้วไม่พบ vulnerability
- [x] เพิ่ม security headers: `nosniff`, `Referrer-Policy`, `X-Frame-Options` และ `Permissions-Policy`
- [x] ไม่ใช้ `npm audit fix --force` เพื่อป้องกันการเปลี่ยน major version โดยไม่ตั้งใจ
- [x] ตรวจสอบผล `npm audit` ซ้ำใน CI/Vercel เมื่อ network registry พร้อมใช้งาน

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
- [ ] ทดสอบ keyboard navigation, screen reader, mobile และกรณีปิด JavaScript
  - [x] ตรวจสอบชื่อฟิลด์และ semantic focus ด้วย browser accessibility snapshot
  - [x] ตรวจสอบ focus-visible ของช่องกรอกปีและปุ่มยืนยัน
  - [x] เพิ่มข้อความ fallback เมื่อปิด JavaScript พร้อมคง route guard ของ `/main`
  - [ ] ทดสอบด้วย screen reader จริง
  - [ ] ทดสอบการปิด JavaScript ใน browser จริง

### Disclaimer page

- [x] สร้าง route `/disclaimer`
- [x] ใส่เนื้อหาภาษาไทยจาก [info/disclaimer.txt](./info/disclaimer.txt)
- [x] จัดโครงสร้างเนื้อหาเป็น 7 หัวข้อให้อ่านง่าย
- [ ] เพิ่มภาษาอังกฤษหลังจากตรวจสอบความหมายกับฉบับภาษาไทย
- [ ] เพิ่มข้อมูลอายุขั้นต่ำ, Responsible Drinking, บริษัท, ช่องทางติดต่อ และวันที่มีผล
- [x] ตรวจสอบข้อความเกี่ยวกับ Privacy, Cookies, Analytics และ Third-party services
- [x] ทำให้หน้า Disclaimer เข้าถึงได้แม้ยังไม่ผ่าน age gate
- [ ] ส่งเนื้อหาให้เจ้าของโครงการและที่ปรึกษากฎหมายอนุมัติก่อนเผยแพร่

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
7. [ ] ให้เจ้าของโครงการอนุมัติข้อความ Age Gate และ Disclaimer
8. [x] เชื่อม Git repository กับ Vercel Preview
9. [x] ทำ browser test สำหรับ Landing, Age Gate และ Disclaimer
10. [ ] ตรวจสอบ Production deployment หลัง legal/content approval

## Phase 2 — ThaiYo product showcase

### Content and assets

- [ ] รับโลโก้, ภาพขวด, ภาพบรรจุภัณฑ์ และภาพ lifestyle
- [ ] รับข้อมูลสินค้า: ส่วนผสม, แหล่งผลิต, ABV, ปริมาตร และ variants
- [ ] รับเรื่องราวแบรนด์และกระบวนการผลิตที่อนุมัติแล้ว
- [ ] รับข้อมูลรสชาติและ serving suggestion ที่ตรวจสอบแล้ว
- [ ] ตรวจสอบสิทธิ์การใช้งานภาพและฟอนต์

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

- [ ] ตรวจสอบ claims ทุกข้อความกับข้อมูลที่อนุมัติแล้ว
- [x] ตรวจสอบการเข้าถึง `/main` ต้องผ่าน age gate
- [ ] ทดสอบ performance, SEO, accessibility และ social sharing metadata
  - [x] ตรวจสอบ route structure, image alt text, accessibility snapshot และ metadata
  - [x] ตรวจสอบ page title, description, robots, Open Graph และ Twitter metadata บน Production
  - [x] ตรวจสอบ Production navigation, named interactive controls และ image completeness
  - [x] ตรวจสอบ mobile viewport 390px และไม่พบ horizontal overflow
  - [x] เก็บ baseline Production บน mobile: DOMContentLoaded ~1.03s, load ~1.40s, transfer ~74KB
  - [ ] วัด performance budget ด้วยข้อมูลภาพและอุปกรณ์เป้าหมายจริง
- [x] ทดสอบ Vercel Preview และ Production deployment

## Phase 3 — กำหนดภายหลัง

- [ ] จัด workshop เพื่อกำหนดเป้าหมายและขอบเขต Phase 3
- [ ] เลือกความสามารถที่ต้องการ: Brand story, product variants, store locator, wholesale contact, events, recipes หรือ multilingual
- [ ] กำหนดเจ้าของเนื้อหาและรอบการอัปเดต
- [ ] ประเมินว่าจำเป็นต้องใช้ Headless CMS หรือไม่
- [ ] กำหนดข้อกำหนดด้านกฎหมาย, Privacy, Cookie และ Analytics
- [ ] กำหนด success metrics และ acceptance criteria
- [ ] สร้าง technical design และประมาณการงานก่อนเริ่มพัฒนา
- [ ] สร้าง backlog และจัดลำดับความสำคัญ

## Blockers / ข้อมูลที่ต้องได้รับ

- [ ] อายุขั้นต่ำที่ได้รับการยืนยันทางกฎหมาย
- [ ] Disclaimer ฉบับอนุมัติและฉบับภาษาอังกฤษ
- [ ] ชื่อนิติบุคคลและข้อมูลติดต่อ
- [ ] โลโก้และภาพผลิตภัณฑ์
- [ ] ข้อมูลสินค้าและ claims ที่อนุมัติ
- [ ] โดเมนเว็บไซต์
- [ ] นโยบาย Analytics, Cookies และ Privacy

## Definition of done

- [x] ผ่าน type check, lint และ production build
- [x] ผ่าน tests ที่เกี่ยวข้อง
- [x] ผ่าน accessibility และ responsive review
- [ ] ไม่มีเนื้อหาทางกฎหมายหรือ product claims ที่ยังไม่ได้รับอนุมัติ
- [x] Preview deployment ผ่านการตรวจสอบ
- [x] Production deployment บน Vercel สำเร็จ
- [x] อัปเดตสถานะงานและเอกสารประกอบให้ตรงกับ implementation จริง

