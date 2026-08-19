import { ImageResponse } from "next/og";
import { getIdentitas } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logoUrl = (await safe(() => getIdentitas(), null))?.logoUrl ?? null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #07271c 0%, #0f4432 55%, #126848 100%)",
        }}
      >
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} width={120} height={120} style={{ objectFit: "contain" }} alt="" />
        ) : (
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: "#126848",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 22C12 22 5 17.5 5 11C5 6.58172 8.13401 4 12 2C15.866 4 19 6.58172 19 11C19 17.5 12 22 12 22Z"
                fill="#f4d88e"
              />
            </svg>
          </div>
        )}
        <div
          style={{
            marginTop: 40,
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            display: "flex",
          }}
        >
          Desa Waliwis
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 30,
            color: "#d6f7e2",
            display: "flex",
          }}
        >
          Kecamatan Mekar Baru, Kabupaten Tangerang, Banten
        </div>
      </div>
    ),
    { ...size }
  );
}
