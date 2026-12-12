import Link from "next/link";
import { FesCalendar } from "@/components/FesCalendar";
import { FesMap } from "@/components/FesMap";
import { Footer, Header, Ticker } from "@/components/Header";
import { BIG_FEST_SLUGS, FESTS, REGIONS, getFest } from "@/data/fests";

const SHORT: Record<string, string> = {
  "fuji-rock": "FUJI ROCK",
  "rock-in-japan": "ROCK IN JAPAN",
  "summer-sonic-tokyo": "SUMMER SONIC",
  "rising-sun": "RISING SUN",
  arabaki: "ARABAKI",
  "kyoto-daisakusen": "京都大作戦",
  "viva-la-rock": "VIVA LA ROCK",
  "monster-bash": "MONSTER baSH",
};

export default function Home() {
  const big = BIG_FEST_SLUGS.map((s) => getFest(s)!).filter(Boolean);

  return (
    <>
      <Header />
      <Ticker />

      <section id="map" className="fv">
        <h1 className="sr-only">FES MAP JAPAN 全国ロックフェスマップ</h1>
        <div className="fvtext">
          <span className="badge">
            <i />
            全国ロックフェスマップ 2027
          </span>
          <p className="lead">地図から気になるフェスを選んでください。日程・会場・アクセス・宿まで、行くための情報をまとめました。</p>
          <div className="fv-actions">
            <Link className="btn" href="#big">
              大型フェスを見る →
            </Link>
            <div className="stat">
              <b>{FESTS.length}</b>
              <span>フェス掲載中</span>
            </div>
          </div>
        </div>
        <FesMap />
      </section>

      <section id="calendar" className="sec">
        <div className="sec-head">
          <h2>
            <span className="en">CALENDAR</span>
            <span className="jp">開催カレンダー</span>
          </h2>
        </div>
        <FesCalendar />
      </section>

      <section id="big" className="sec">
        <div className="sec-head">
          <h2>
            <span className="en">BIG FES!!</span>
            <span className="jp">大型フェス</span>
          </h2>
        </div>
        <div className="cards">
          {big.map((f) => (
            <Link key={f.slug} href={`/fes/${f.slug}`} className="card">
              <div className="top">
                <span className="month">{f.period}</span>
                <span className="cn">{SHORT[f.slug] ?? f.name}</span>
              </div>
              <div className="body">
                <b>{f.name}</b>
                <span>
                  {f.pref}・{f.venue}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="area" className="sec">
        <div className="sec-head">
          <h2>
            <span className="en">AREA</span>
            <span className="jp">地方からさがす</span>
          </h2>
        </div>
        <div className="areas">
          {REGIONS.map((r) => {
            const list = FESTS.filter((f) => f.region === r);
            return (
              <div key={r} className="area">
                <h3>
                  {r}
                  <span>{list.length}フェス</span>
                </h3>
                <ul>
                  {list.map((f) => (
                    <li key={f.slug}>
                      <Link href={`/fes/${f.slug}`}>{f.name}</Link>
                      <small>{f.period}</small>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </>
  );
}
