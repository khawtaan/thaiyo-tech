import { PROVINCE_LOCATIONS, projectProvince, THAILAND_OUTLINE } from "@/lib/province-map";

export default function ProvinceMap({ province }: { province: string }) {
  const name = province.replace(/^จังหวัด\s*/, "").trim();
  const location = PROVINCE_LOCATIONS[name as keyof typeof PROVINCE_LOCATIONS];
  const point = location ? projectProvince(location.longitude, location.latitude) : null;
  return <figure className="province-map">
    <svg viewBox="0 0 510 790" role="img" aria-label={`แผนที่ประเทศไทย แสดงจังหวัด${name}`}>
      <title>{`จังหวัด${name}`}</title>
      <path className="province-map-land" d={THAILAND_OUTLINE} />
      {point && <g className="province-map-pin" data-province={name} transform={`translate(${point.x} ${point.y})`}>
        <circle className="province-map-halo" r="13" />
        <circle className="province-map-point" r="5" />
        <path className="province-map-leader" d="M 8 -7 L 20 -23 L 100 -23" />
        <text x="22" y="-31">{name}</text>
      </g>}
      <text x="24" y="42" className="province-map-country">THAILAND</text>
    </svg>
    <figcaption>{point ? `จังหวัด${name} · ตำแหน่งตัวแทนระดับจังหวัด ไม่ใช่พิกัดฟาร์ม` : `ยังไม่มีตำแหน่งจังหวัด${name}`}</figcaption>
  </figure>;
}
