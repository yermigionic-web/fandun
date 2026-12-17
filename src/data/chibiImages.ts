import type { StaticImageData } from "next/image";
import haesol from "../../assets/bias-sds/haesol-chibi.png";
import dan from "../../assets/bias-sds/dan-chibi.png";
import sora from "../../assets/bias-sds/sora-chibi.png";
import miro from "../../assets/bias-sds/miro-chibi.png";
import yeoreum from "../../assets/bias-sds/yeoreum-chibi.png";
import bok from "../../assets/bias-sds/bok-chibi.png";
import minwon from "../../assets/bias-sds/minwon-chibi.png";
import nagyeong from "../../assets/bias-sds/nakyung-chibi.png";
import dahae from "../../assets/bias-sds/dahae-chibi.png";
import type { HunterId } from "@/types";

const url = (image: StaticImageData) => image.src;

export const chibiSrc: Record<HunterId, string> = {
  haesol: url(haesol),
  dan: url(dan),
  sora: url(sora),
  miro: url(miro),
  yeoreum: url(yeoreum),
  bok: url(bok),
  minwon: url(minwon),
  nagyeong: url(nagyeong),
  dahae: url(dahae),
};
