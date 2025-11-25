import { useEffect, useState } from "react";
import SearchForm from "./components/SearchForm";
import InfoPanel from "./components/InfoPanel";
import MapView from "./components/MapView";

export interface IpData {
  ip: string;
  isp: string;
  location: {
    city: string;
    region: string;
    country: string;
    timezone: string;
    lat: number;
    lng: number;
  };
}

const API_KEY = "at_FQDtspCOL16ykVv4WBN8Ux3vTNedI";

export default function App() {
  const [data, setData] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(false);

  async function getIpDetails(ip?: string) {
    setLoading(true);
    try {
      const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}${ip ? `&ipAddress=${ip}` : ""}`;
      const res = await fetch(url);
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getIpDetails();
  }, []);

  return (
    <main>
      <div className="top">
        <h1 className="title">IP Address Tracker</h1>
        <SearchForm onSearch={getIpDetails} loading={loading} />
        <InfoPanel data={data} />
      </div>

      <MapView
  coords={
    data?.location
      ? { lat: data.location.lat, lng: data.location.lng }
      : null
  }
/>

    </main>
  );
}
