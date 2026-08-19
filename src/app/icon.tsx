import { ImageResponse } from "next/og";
import { getIdentitas } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const logoUrl = (await safe(() => getIdentitas(), null))?.logoUrl ?? null;

  if (logoUrl) {
    return new ImageResponse(
      (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} width={32} height={32} style={{ objectFit: "contain" }} alt="" />
      ),
      { ...size }
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: "#126848",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 22C12 22 5 17.5 5 11C5 6.58172 8.13401 4 12 2C15.866 4 19 6.58172 19 11C19 17.5 12 22 12 22Z"
            fill="#f4d88e"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
