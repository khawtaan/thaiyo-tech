"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { pickDemoFlavor } from "@/lib/demo-flavors";
import { normalizeDemoCode } from "@/lib/demo-traceability";

export default function TraceabilityPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function continueToProductInfo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!code.trim()) {
      setError("กรุณากรอกรหัสจากขวด หรือกด Scan QR (Demo)");
      return;
    }

    openProductInfo(normalizeDemoCode(code));
  }

  function openProductInfo(nextCode: string) {
    const flavor = pickDemoFlavor();
    router.push(`/product-info/${encodeURIComponent(nextCode)}?flavor=${flavor.id}`);
  }

  function simulateScan() {
    const scannedCode = "TY-DEMO-QR-001";
    setCode(scannedCode);
    setError("");
    openProductInfo(scannedCode);
  }

  return (
    <main className="demo-page page-shell">
      <header className="demo-header">
        <a href="/main" className="text-link">← Back to ThaiYo</a>
        <span className="demo-badge">DEMO DATA</span>
      </header>
      <section className="demo-hero" aria-labelledby="traceability-title">
        <p className="section-number">TRACEABILITY / 01</p>
        <h1 id="traceability-title">ค้นพบเรื่องราว<br /><em>จากรหัสบนขวด</em></h1>
        <p>กรอกรหัสจากขวดหรือจำลองการสแกน QR Code เพื่อดูข้อมูล Product Info และรสชาติที่สุ่มสำหรับการสาธิต</p>
      </section>
      <form className="traceability-form" onSubmit={continueToProductInfo}>
        <label htmlFor="traceability-code">Code จากขวด</label>
        <div className="traceability-input-row">
          <input id="traceability-code" value={code} onChange={(event) => setCode(event.target.value)} placeholder="เช่น TY-DEMO-QR-001" autoComplete="off" />
          <button type="submit" className="primary-button">ดูข้อมูล</button>
        </div>
        {error && <p className="form-message error" role="alert">{error}</p>}
        <button type="button" className="secondary-button" onClick={simulateScan}>Scan QR (Demo)</button>
        <p className="demo-note">การสแกนในหน้านี้เป็น mockup ไม่มีการเปิดกล้องและไม่บันทึกข้อมูล</p>
      </form>
    </main>
  );
}
