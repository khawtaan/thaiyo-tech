"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import { getDemoFlavor } from "@/lib/demo-flavors";
import { getDemoBatch } from "@/lib/demo-traceability";

const RADAR_LABELS = ["กลิ่น", "ความหวาน", "ความเปรี้ยว", "Body", "เอกลักษณ์ข้าว", "รสคงค้าง"];
export default function ProductInfoPage() {
  const params = useParams<{ code: string }>();
  const searchParams = useSearchParams();
  const flavor = getDemoFlavor(searchParams.get("flavor"));
  const code = decodeURIComponent(params.code);
  const batch = getDemoBatch(code);
  const isPublished = batch.status === "published";

  return (
    <main className="demo-page page-shell product-info-page">
      <header className="demo-header">
        <Link href="/traceability" className="text-link">← Scan another code</Link>
        <span className="demo-badge">DEMO DATA</span>
      </header>
      <section className={`product-info-hero flavor-${flavor.tone}`} aria-labelledby="product-info-title">
        <p className="section-number">PRODUCT INFO / BATCH DEMO</p>
        <h1 id="product-info-title">{flavor.name}</h1>
        <p>{flavor.note}</p>
        <span className="product-code">CODE / {code}</span>
        <div className={`flavor-product-image flavor-product-${flavor.id}`} role="img" aria-label={`${flavor.name} ThaiYo product image`} />
      </section>
      {!isPublished && <section className={`batch-status batch-status-${batch.status}`} role="status"><strong>{batch.statusLabel}</strong><p>{batch.productionNote}</p></section>}
      <section className="product-info-grid" aria-label="Product information">
        <article className="info-card"><span>Batch number</span><strong>{batch.batchNumber}</strong><p>{batch.statusLabel}</p></article>
        <article className="info-card"><span>พันธุ์ข้าว / Origin</span><strong>{batch.riceVariety}</strong><p>แหล่งที่มา: {batch.origin}<br />ข้อมูลตัวอย่างสำหรับ mockup</p></article>
        <article className="info-card"><span>Flavor</span><strong>{flavor.name}</strong><p>{flavor.note}</p></article>
      </section>
      {isPublished && batch.timeline && batch.originArea && <section className="provenance-section" aria-labelledby="provenance-title">
          <div className="provenance-heading"><p className="section-number">BATCH PROVENANCE</p><h2 id="provenance-title">จากวัตถุดิบสู่การบรรจุ</h2><p>ลำดับเหตุการณ์สำหรับการสาธิต โดยแสดงเฉพาะข้อมูลที่อนุมัติให้เปิดเผย</p></div>
          <div className="provenance-intro">
            <div className="provenance-main">
              <div className="origin-story"><h3>เรื่องราวของวัตถุดิบข้าว</h3><p>{batch.originStory}</p></div>
              <div className="provenance-layout">
                <ol className="batch-timeline" aria-label="Batch production timeline">{batch.timeline.map((event) => <li key={event.label}><span className={`timeline-dot timeline-dot-${event.status}`} aria-hidden="true" /><div><strong>{event.label}</strong><p>{event.detail}</p><small>{event.status === "approved" ? "Approved demo information" : "Demo event"}</small></div></li>)}</ol>
              </div>
            </div>
            <section className="origin-map-card" aria-labelledby="origin-map-title"><p className="section-number">ORIGIN AREA</p><h3 id="origin-map-title">แหล่งที่มาบนแผนที่ประเทศไทย</h3><div className="origin-map-visual" role="img" aria-label={`ประเทศไทย ไฮไลต์ ${batch.originArea.province}`}><Image src="/images/thailand-origin-map.png" alt="" width={1024} height={1536} /><span className="map-region-label">ประเทศไทย</span><span className="map-province-label">ไฮไลต์ {batch.originArea.province}</span></div></section>
          </div>
      </section>}
      <section className="taste-section" aria-labelledby="taste-title">
        <div><p className="section-number">TASTE NOTES</p><h2 id="taste-title">เรื่องราวของรสชาติ</h2></div>
        <p>{flavor.taste}</p>
      </section>
      <section className="sensory-section" aria-labelledby="sensory-title">
        <div><p className="section-number">SENSORY PROFILE</p><h2 id="sensory-title">A taste map for this batch</h2><p>ค่าทั้งหมดเป็นข้อมูลจำลองเพื่อแสดงรูปแบบการนำเสนอ ไม่ใช่ผลวิเคราะห์หรือ product claim</p></div>
        <div className="radar-layout"><figure><RadarChart values={flavor.profile} /><figcaption>Scale 1–5 · Demo sensory profile</figcaption></figure><table><caption className="sr-only">Sensory profile values</caption><tbody>{RADAR_LABELS.map((label, index) => <tr key={label}><th scope="row">{label}</th><td>{flavor.profile[index]} / 5</td></tr>)}</tbody></table></div>
      </section>
      <section className="comments-section" aria-labelledby="comments-title">
        <div><p className="section-number">COMMUNITY NOTES</p><h2 id="comments-title">Top likes</h2><p>ตัวอย่างความคิดเห็นสำหรับการสาธิตรูปแบบ community feedback</p></div>
        <div className="comments-list">{flavor.comments.map((comment) => <article className="comment-card" key={comment.name}><div><strong>{comment.name}</strong><span>Top like · {comment.likes}</span></div><p>“{comment.text}”</p></article>)}</div>
      </section>
    </main>
  );
}

function RadarChart({ values }: { values: number[] }) {
  const points = values.map((value, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / values.length;
    const radius = value * 8.5;
    return `${50 + Math.cos(angle) * radius},${50 + Math.sin(angle) * radius}`;
  }).join(" ");

  return <div className="radar-chart" role="img" aria-label="Sensory profile radar chart"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon className="radar-grid" points="50,5 93,29 93,71 50,95 7,71 7,29" /><polygon className="radar-grid inner" points="50,22 78,37 78,63 50,78 22,63 22,37" /><polygon className="radar-shape" points={points} /></svg></div>;
}
