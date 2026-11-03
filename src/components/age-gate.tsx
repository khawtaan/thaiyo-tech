"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { validateBirthYears } from "@/lib/age-validation";

const VERIFIED_KEY = "thaiyo-age-verified";

type ValidationState = "idle" | "error";

export default function AgeGate() {
  const router = useRouter();
  const [gregorianYear, setGregorianYear] = useState("");
  const [buddhistYear, setBuddhistYear] = useState("");
  const [status, setStatus] = useState<ValidationState>("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const adInput = gregorianYear.trim();
    const beInput = buddhistYear.trim();
    const currentYear = new Date().getFullYear();

    const result = validateBirthYears(adInput, beInput, currentYear);

    if (result.code === "missing-year") {
      setStatus("error");
      setMessage("กรุณากรอกปีเกิด ค.ศ. หรือ พ.ศ. อย่างใดอย่างหนึ่ง");
      return;
    }

    if (result.code === "invalid-year" || result.code === "mismatched-years") {
      setStatus("error");
      setMessage("กรุณาตรวจสอบปีเกิดที่กรอกให้ถูกต้อง หากกรอกทั้งสองแบบต้องตรงกัน");
      return;
    }

    if (result.code === "underage") {
      setStatus("error");
      setMessage("เว็บไซต์นี้สำหรับผู้ที่มีอายุครบ 20 ปีบริบูรณ์ขึ้นไปเท่านั้น");
      return;
    }

    window.localStorage.setItem(VERIFIED_KEY, "true");
    document.cookie = `${VERIFIED_KEY}=true; Max-Age=2592000; Path=/; SameSite=Lax`;
    setStatus("idle");
    setMessage("ยืนยันสำเร็จ");
    router.push("/main");
  }

  return (
    <div className="age-gate" aria-labelledby="age-gate-title">
      <p className="age-gate-kicker">WELCOME TO THAIYO</p>
      <h1 id="hero-title" className="sr-only">ThaiYo Craft Sato</h1>
      <h2 id="age-gate-title">ยืนยันอายุของคุณ</h2>
      <p className="age-gate-copy">
        เว็บไซต์นี้มีเนื้อหาเกี่ยวกับเครื่องดื่มแอลกอฮอล์
        <br />
        กรุณายืนยันว่าคุณมีอายุครบ 20 ปีบริบูรณ์ขึ้นไป
      </p>
      <p className="age-gate-copy age-gate-copy-en">
        This website contains information about alcoholic beverages.
        <br />
        Please confirm that you are 20 years of age or older.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <p id="year-help" className="year-help">กรอกปีเกิดเพียงอย่างใดอย่างหนึ่ง หรือกรอกทั้งสองแบบเพื่อยืนยันความถูกต้อง</p>
        <div className="year-grid">
          <label htmlFor="gregorian-year">
            ปีเกิด ค.ศ.
            <span>Gregorian year (AD)</span>
            <input
              id="gregorian-year"
              name="gregorianYear"
              autoComplete="bday-year"
              aria-describedby="year-help"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              placeholder="เช่น 1990"
              value={gregorianYear}
              onChange={(event) => setGregorianYear(event.target.value.replace(/\D/g, ""))}
            />
          </label>
          <label htmlFor="buddhist-year">
            ปีเกิด พ.ศ.
            <span>Buddhist year (BE)</span>
            <input
              id="buddhist-year"
              name="buddhistYear"
              aria-describedby="year-help"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              placeholder="เช่น 2533"
              value={buddhistYear}
              onChange={(event) => setBuddhistYear(event.target.value.replace(/\D/g, ""))}
            />
          </label>
        </div>

        {status === "error" && <p className="form-message error" role="alert">{message}</p>}
        {status === "idle" && message && <p className="form-message success" role="status">{message}</p>}

        <button type="submit" className="primary-button">ยืนยันอายุ / Enter</button>
      </form>

      <p className="age-gate-note">
        การยืนยันนี้เป็นการรับรองด้วยตนเอง กรุณาดื่มอย่างรับผิดชอบ
      </p>
    </div>
  );
}
