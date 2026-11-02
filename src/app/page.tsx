import Image from "next/image";
import AgeGate from "@/components/age-gate";

export default function Home() {
  return (
    <main className="landing-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-content page-shell">
          <div className="brand-lockup">
            <Image className="brand-logo" src="/images/thaiyo_logo.png" alt="ThaiYo" width={377} height={172} priority />
            <p className="script-line">Celebrate the Thai Way.</p>
            <span className="gold-rule" aria-hidden="true" />
            <p className="eyebrow">THAI CRAFT DRINK</p>
          </div>

          <div className="age-gate-wrap">
            <AgeGate />
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <p>ThaiYo Craft Sato</p>
        <a href="/disclaimer">ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์</a>
      </footer>
    </main>
  );
}
