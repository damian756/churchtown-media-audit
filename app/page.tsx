import Image from "next/image";
import Link from "next/link";
import JsonLd from "./components/JsonLd";
import Village from "./components/Village";
import { InstitraceMark, WellTenderedMark } from "./components/Marks";
import { pageMeta } from "@/lib/seo";
import { NAP, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { homeGraph } from "@/lib/schema";
import { HOME_RECORD as R, INSTITRACE_URL, SEAT, seatTerms } from "@/lib/institrace";
import { HOME_BID as B, WELLTENDERED_URL, wellTenderedFromPrice } from "@/lib/welltendered";

export const metadata = pageMeta({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
});

/**
 * Regenerated hourly, so the seat's price changes over by itself on 1 January 2027 (lib/institrace.ts seatTerms) and
 * a change to Well Tendered's price reaches the page (lib/welltendered.ts).
 */
export const revalidate = 3600;

/**
 * The home page (Damian, 7 Dec 2026: the company's site "needs to be the site that owns institrace and well tendered,
 * and needs to look like it"; his pick of the mock-up, "Yes, carry on", then "Yes, build it"). The opening on the deep
 * panel with the drawing of Churchtown; the two businesses side by side, each with one real example, its price and one
 * button; who runs it; a way to write to the company. Duly and Hazel stand on their own cards' top edges and wave
 * across the gap: the one place the two meet. The old addresses that land on #services land on the two businesses.
 */
export default async function Home() {
  const seat = seatTerms();
  const bidFrom = await wellTenderedFromPrice();

  return (
    <>
      <JsonLd data={homeGraph()} />

      <section className="hero">
        <div className="words">
          <p className="eyebrow">{NAP.legalName}</p>
          <h1>
            The company behind <span className="hl">Institrace</span> and{" "}
            <span className="hl">Well Tendered.</span>
          </h1>
          <p className="lede">
            A small company in Southport, founded and run by <span className="nw">Damian Roche.</span>
          </p>
        </div>
        <Village />
      </section>

      <section className="band" id="services" aria-labelledby="runs">
        <h2 id="runs">What we run</h2>
        <p className="sub">Two businesses, each on its own site.</p>
        <div className="runs">
          <article className="biz it">
            <p className="k">The public record</p>
            <InstitraceMark />
            <p className="say">
              An index of what UK public bodies decide, buy and spend. Every record is linked to the
              paper, notice or file it <span className="nw">came from.</span>
            </p>
            <div className="one">
              <p className="lab">One record</p>
              <p className="what">{R.title}</p>
              <p className="by">{R.body.name}</p>
              <div className="span">
                <div>
                  <b>{R.decided.short}</b>
                  <small>In the papers</small>
                </div>
                <div className="mid">
                  <span>{R.leadDays} days</span>
                </div>
                <div className="end">
                  <b>{R.tender.short}</b>
                  <small>Tender notice</small>
                </div>
              </div>
            </div>
            <div className="go">
              <p>
                <b>A seat is £{seat.individual} a month, plus VAT.</b>
                <br />
                {SEAT.trialDays} days free, no card.
              </p>
              <a className="btn deep" href={INSTITRACE_URL} target="_blank" rel="noopener noreferrer">
                Open Institrace
              </a>
            </div>
          </article>

          {/* Duly (Institrace) and Hazel (Well Tendered). Duly's file is written by the institrace repo's
              scripts/illustrations/duly-churchtown-media.ts and pinned there by hash; Hazel's is her own export.
              Neither is redrawn here, and neither appears anywhere else on this site. Decorative. */}
          <div className="meet" aria-hidden="true">
            <Image src="/duly-hello.svg" alt="" width={187} height={200} unoptimized />
            <Image className="hz" src="/hazel-hello.svg" alt="" width={280} height={216} unoptimized />
          </div>

          <article className="biz wt">
            <p className="k">The service</p>
            <WellTenderedMark />
            <p className="say">
              Bid writing for small UK suppliers. We read the invitation, write the bid and fill in
              every form. You tick, sign <span className="nw">and send.</span>
            </p>
            <div className="one">
              <p className="lab">One real bid</p>
              <p className="what">{B.title}</p>
              <p className="by">{B.client}</p>
              <div className="span">
                <div>
                  <b>{B.from.figure}</b>
                  <small>{B.from.label}</small>
                </div>
                <div className="mid">
                  <span>became</span>
                </div>
                <div className="end">
                  <b>{B.to.figure}</b>
                  <small>{B.to.label}</small>
                </div>
              </div>
            </div>
            <div className="go">
              <p>
                <b>From £{bidFrom.toLocaleString("en-GB")} a bid, before VAT.</b>
                <br />A fixed price for each bid.
              </p>
              <a className="btn straw" href={WELLTENDERED_URL} target="_blank" rel="noopener noreferrer">
                Visit Well Tendered
              </a>
            </div>
          </article>
        </div>
        <p className="same">
          Institrace&apos;s records are the same for every reader. They are not changed or ordered for
          Well Tendered or its clients. <Link href="/disclosure">Disclosure</Link>
        </p>
      </section>

      <section className="band" aria-labelledby="who">
        <h2 id="who">Who runs it</h2>
        <div className="who">
          <Image
            src="/images/damian-roche.webp"
            alt="Damian Roche"
            width={690}
            height={744}
            sizes="168px"
          />
          <div>
            <p>
              Damian Roche founded Churchtown Media and is its director. He served in the British Army
              with the Queen&apos;s Guards, then spent twenty years in software: programming, web
              development and cyber security, specialising in architecture. He lives in Churchtown,
              the part of Southport the company is <span className="nw">named after.</span>
            </p>
            <p className="reach">
              <Link href="/about">About Damian</Link>, or write to{" "}
              <a href={`mailto:${NAP.emailDamian}`} className="nw">
                {NAP.emailDamian}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="close">
        <div>
          <h2>Write to the company</h2>
          <p>For anything that belongs to neither business.</p>
        </div>
        <Link className="btn deep" href="/contact">
          Contact
        </Link>
      </section>
    </>
  );
}
