import { amazonTag } from "./amazon";
import { hotelsEnabled } from "./hotels";

/** 使っているアフィリエイトの名前（フッターとプライバシーポリシーの表記に使う） */
export function affiliatePrograms(): string[] {
  return [hotelsEnabled() && "楽天アフィリエイト", amazonTag() && "Amazonアソシエイト"].filter((x): x is string =>
    Boolean(x),
  );
}
