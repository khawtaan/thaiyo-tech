"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BackToTop from "@/components/back-to-top";

const VERIFIED_KEY = "thaiyo-age-verified";

export default function MainPage() {
  const router = useRouter();
  const [checkingAccess, setCheckingAccess] = useState(true);

  useEffect(() => {
    if (window.localStorage.getItem(VERIFIED_KEY) !== "true") {
      router.replace("/");
      return;
    }
    const readyTimer = window.setTimeout(() => setCheckingAccess(false), 0);
    return () => window.clearTimeout(readyTimer);
  }, [router]);

  if (checkingAccess) {
    return <main className="main-loading" aria-label="กำลังโหลด ThaiYo">กำลังเตรียมประสบการณ์ ThaiYo…</main>;
  }

  return (
    <main className="main-page">
      <header className="main-nav page-shell">
        <Link href="/main" aria-label="ThaiYo home">
          <Image src="/images/thaiyo_logo.png" alt="ThaiYo" width={377} height={172} priority />
        </Link>
        <nav aria-label="Main navigation">
          <a className="nav-link" href="#company">Company</a>
          <a className="nav-link" href="#flavors">Flavors</a>
          <a className="nav-link" href="#digital">Digital</a>
          <Link className="nav-link" href="/traceability">Traceability</Link>
          <Link className="nav-link" href="/smart-farm">Smart Farm</Link>
          <Link className="nav-link" href="/smart-factory">Smart Factory</Link>
        </nav>
        <Link className="nav-link nav-policy" href="/disclaimer">Disclaimer</Link>
      </header>

      <section className="main-hero page-shell" aria-labelledby="main-title">
        <div className="main-hero-copy">
          <p className="eyebrow">THAI CRAFT DRINK</p>
          <h1 id="main-title">ยกระดับข้าวไทย<br /><em>ให้โลกได้รู้จัก</em></h1>
          <p>ThaiYo ถ่ายทอดอัตลักษณ์ของข้าวไทยผ่านเครื่องดื่มคราฟต์ที่เติบโตไปพร้อมกับเกษตรกรและชุมชน</p>
          <a className="text-link" href="#company">Discover the Thai way <span aria-hidden="true">↓</span></a>
        </div>
        <div className="main-hero-art">
          <div className="hero-art-ring" aria-hidden="true" />
          <Image className="origin-image" src="/images/thaiyo-origin-fermentation.png" alt="Thai rice field and traditional clay vessels prepared for small-batch sato fermentation" width={2048} height={1152} priority />
        </div>
      </section>

      <section id="company" className="content-section company-section">
        <div className="page-shell company-scrollytelling">
          <div className="section-intro company-sticky">
            <p className="section-number">01 / COMPANY</p>
            <h2>ข้าวไทย<br /><em>ไกลกว่าจาน</em></h2>
            <p className="scroll-hint">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></p>
          </div>
          <div className="company-story">
            <article className="story-card">
              <p className="story-kicker">CORPORATE IDENTITY</p>
              <h3>ยกระดับข้าวไทยด้วยคุณภาพ อัตลักษณ์ และการเติบโตร่วมกับชุมชน</h3>
              <p>เราเชื่อว่าข้าวไทยไม่ได้จบลงบนจาน แต่สามารถเดินทางไปสู่ประสบการณ์ใหม่ที่สะท้อนราก วัฒนธรรม และความตั้งใจของผู้คนเบื้องหลังวัตถุดิบ</p>
              <div className="story-rice-mark" aria-hidden="true"><span /><span /><span /></div>
            </article>
            <article className="story-card">
              <p className="story-kicker">MISSION</p>
              <h3>สร้างคุณค่าใหม่ให้ข้าวและสินค้าชุมชนไทย</h3>
              <p>ยกระดับข้าวไทยและสินค้าชุมชนสู่แอลกอฮอล์ข้าวพรีเมียมระดับสากล ผ่านอัตลักษณ์ของสายพันธุ์และถิ่นกำเนิด พร้อมสร้างรายได้และความก้าวหน้าให้เกษตรกรและชุมชนไทย</p>
              <p className="story-caption">From origin to expression.</p>
            </article>
            <article className="story-card">
              <p className="story-kicker">VISION</p>
              <h3>“โลกรู้จัก THAIYO”</h3>
              <p>แบรนด์ไทยระดับสากลที่เติบโตไปพร้อมเกษตรกรและชุมชนไทย ให้ทุกกระป๋องเป็นบทสนทนาระหว่างผืนดิน ภูมิปัญญา และคนรุ่นใหม่</p>
              <p className="story-caption">Thai origin. Global curiosity.</p>
            </article>
            <article className="story-card story-values">
              <p className="story-kicker">CORE VALUES</p>
              <div className="values-row">
                <span>01 มองข้าวให้ไกลกว่าจาน</span>
                <span>02 คุณภาพคือรากฐาน</span>
                <span>03 ชุมชนคือหุ้นส่วน</span>
                <span>04 ความเป็นไทยคือจุดขาย</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="flavors" className="content-section flavors-section">
        <div className="page-shell flavor-scrollytelling">
          <div className="section-heading centered-heading">
            <p className="section-number">02 / FLAVORS</p>
            <h2>Find your <em>Thai note</em></h2>
            <p className="section-lead">สาโทข้าวเหนียวที่เดินทางจากภูมิปัญญาท้องถิ่นสู่รสชาติร่วมสมัย แต่ละกระป๋องมีคาแรกเตอร์ของตัวเองและยังคงรากของข้าวไทยไว้อย่างชัดเจน</p>
            <p className="scroll-hint flavor-scroll-hint">SCROLL TO TASTE <span aria-hidden="true">↓</span></p>
            <p>สัมผัสคาแรกเตอร์ที่แตกต่างจากฐานข้าวไทยในแต่ละรสชาติ</p>
          </div>
          <div className="flavor-product-stage">
            <Image src="/images/info/Allset_fullHD.png" alt="ThaiYo Sticky Rice Sato collection in Original, Yuzu, Lychee and Thai Herbal flavors" width={1377} height={768} />
          </div>
          <div className="flavor-grid">
            <Flavor name="Original" note="ต้นตำรับ" tone="gold" />
            <Flavor name="Yuzu" note="สดใสและหอมซิตรัส" tone="yellow" />
            <Flavor name="Lychee" note="หอมหวานละมุน" tone="rose" />
            <Flavor name="Thai Herbal" note="กลิ่นอายสมุนไพรไทย" tone="green" />
          </div>
        </div>
      </section>

      <section id="digital" className="content-section digital-section">
        <div className="page-shell digital-scrollytelling">
          <div className="section-intro">
            <p className="section-number">03 / DIGITAL</p>
            <h2>Crafted with<br /><em>connection</em></h2>
            <p className="section-lead">เทคโนโลยีของ ThaiYo ทำหน้าที่เชื่อมผู้คนกลับไปหาที่มาของวัตถุดิบ เรื่องราวของชุมชน และคุณภาพที่พัฒนาต่อได้ในทุก batch</p>
            <p className="scroll-hint">SCROLL TO CONNECT <span aria-hidden="true">↓</span></p>
          </div>
          <div className="digital-cards">
            <DigitalCard number="01" title="Digital Brand Experience" icon="✦" text="ถ่ายทอดอัตลักษณ์ไทย เรื่องราวสินค้า และคุณค่าชุมชนผ่านเว็บไซต์ Social Media และ Digital Content เพื่อสร้างการรับรู้และความแตกต่าง ให้ผู้คนสัมผัส ThaiYo ได้ตั้งแต่เรื่องราวก่อนเปิดกระป๋อง" />
            <DigitalCard number="02" title="Digital Traceability" icon="⌁" text="ตรวจสอบย้อนกลับผ่าน QR Code ที่ระบุ Batch การผลิตและวัตถุดิบหลัก เช่น สายพันธุ์ข้าวและส่วนผสมของรสชาติ เพื่อเชื่อมโยงผู้ดื่มกลับไปสู่ที่มาของสินค้าอย่างโปร่งใส" />
            <DigitalCard number="03" title="Digital Smart Farming" icon="⌬" text="ระบบจัดการฟาร์มที่นำ IoT Sensor เข้ามาเก็บตัวแปรต่างๆ เพื่อนำข้อมูลไปวิเคราะห์ต่อ สนับสนุนการตัดสินใจและการพัฒนาคุณภาพในระยะยาว" />
          </div>
        </div>
      </section>

      <footer className="main-footer">
        <div className="page-shell footer-inner">
          <Image className="page-logo" src="/images/thaiyo_logo.png" alt="ThaiYo" width={377} height={172} />
          <p>Celebrate the Thai Way.</p>
          <Link href="/disclaimer">ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์</Link>
        </div>
      </footer>
      <BackToTop />
    </main>
  );
}

function Flavor({ name, note, tone }: { name: string; note: string; tone: string }) {
  return <article className={`flavor-card flavor-${tone}`}><p className="flavor-index">THAIYO / 0{name === "Original" ? 1 : name === "Yuzu" ? 2 : name === "Lychee" ? 3 : 4}</p><h3>{name}</h3><p>{note}</p></article>;
}

function DigitalCard({ number, title, icon, text }: { number: string; title: string; icon: string; text: string }) {
  return <article className="digital-card"><span className="digital-number">{number}</span><span className="digital-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>;
}
