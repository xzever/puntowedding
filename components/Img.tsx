import * as React from "react";
import NextImage from "next/image";

const SEED_MAP: Record<string, number> = {
  bride1: 1027, bride2: 1062, bride3: 177, bride4: 823, bride5: 1011,
  bride6: 1062, bride7: 1043, bride8: 64, bride9: 177, bride10: 1027,
  detail1: 325, detail2: 1059, detail3: 1015, detail4: 836,
  atelier1: 1078, atelier2: 1059, story1: 823, story2: 177,
  mannequin: 1062, // cansız manken — karanlık/portre tarzı
};

export interface ImgProps {
  seed?: string;
  w?: number;
  h?: number;
  alt?: string;
  style?: React.CSSProperties;
  className?: string;
}

export function Img({
  seed = "bride1",
  w = 400,
  h = 540,
  alt = "",
  style,
  className,
}: ImgProps) {
  const id = SEED_MAP[seed] ?? 1027;
  const src = `https://picsum.photos/id/${id}/${w}/${h}`;

  return (
    <div
      className={className}
      style={{
        width: "100%",
        height: "100%",
        background: "#0d0d0d",
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      <NextImage
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        style={{ objectFit: "cover" }}
        unoptimized
      />
    </div>
  );
}
