import type { IpData } from "../App";

export default function InfoPanel({ data }: { data: IpData | null }) {
  return (
    <div className="info">
      <div>
        <span className="field-name">IP Address</span>
        <span className="info-field">{data?.ip || "---"}</span>
      </div>

      <div>
        <span className="field-name">Location</span>
        <span className="info-field">
          {data
            ? `${data.location.city}, ${data.location.region}, ${data.location.country}`
            : "---"}
        </span>
      </div>

      <div>
        <span className="field-name">Timezone UTC</span>
        <span className="info-field">{data?.location.timezone || "---"}</span>
      </div>

      <div>
        <span className="field-name">ISP</span>
        <span className="info-field">{data?.isp || "---"}</span>
      </div>
    </div>
  );
}
