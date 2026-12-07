import Image from "next/image";
import Link from "next/link";
import OutLink from "../components/OutLink";
import SlimHero from "../components/SlimHero";
import JsonLd from "../components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { ABOUT_DESCRIPTION, NAP } from "@/lib/site";
import { aboutGraph } from "@/lib/schema";
import { INSTITRACE_LAUNCHED, INSTITRACE_URL } from "@/lib/institrace";
import { WELLTENDERED_OPENED, WELLTENDERED_URL } from "@/lib/welltendered";

export const metadata = pageMeta({
  title: "About Damian Roche",
  description: ABOUT_DESCRIPTION,
  path: "/about",
});

/** His background, in his words of 7 Dec 2026 (never "self-taught": "sounds like a vibe cover"). */
const FACTS: { label: string; text: string }[] = [
  { label: "Based", text: "Churchtown, Southport" },
  { label: "Before", text: "British Army, the Queen's Guards" },
  { label: "Since", text: "Twenty years in software, security and architecture" },
  { label: "Now", text: "Director, Churchtown Media Ltd" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutGraph()} />

      <SlimHero eyebrow="About" title="Damian Roche" lede="Founder and director of Churchtown Media Ltd." />

      <section className="about">
        <aside className="card side">
          <Image
            src="/images/damian-roche.webp"
            alt="Damian Roche"
            width={690}
            height={744}
            sizes="(min-width: 821px) 256px, 120px"
            preload
          />
          <dl className="facts">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
            <div>
              <dt>Reach</dt>
              <dd>
                <a href={`mailto:${NAP.emailDamian}`}>{NAP.emailDamian}</a>
                <br />
                <a href={`tel:${NAP.telephone}`}>{NAP.telephoneDisplay}</a>
                <br />
                <OutLink href="https://www.linkedin.com/in/damian-roche/">LinkedIn</OutLink>
              </dd>
            </div>
          </dl>
        </aside>
        <div className="card text">
          <p>
            I started Churchtown Media in Southport. My working week goes on the two businesses the
            company runs, <OutLink href={INSTITRACE_URL}>Institrace</OutLink> and{" "}
            <OutLink href={WELLTENDERED_URL}>Well Tendered</OutLink>.
          </p>
          <p>
            Before this I served in the British Army with the Queen&apos;s Guards. Since then I have
            spent twenty years in software: programming, building web systems and working in{" "}
            <span className="nw">cyber security.</span>
          </p>
          <p>
            My specialism is architecture: deciding how a system is put together so that it stays
            fast, secure and simple to change. Both businesses are built on{" "}
            <span className="nw">that work.</span>
          </p>
          <p>
            Councils and NHS bodies publish what they decide, buy and spend, each on its own website
            and in its own format. Institrace, which launched in {INSTITRACE_LAUNCHED}, reads those
            papers, notices and spend files, joins them up, and names the file every record{" "}
            <span className="nw">came from.</span>
          </p>
          <p>
            Well Tendered, which opened in {WELLTENDERED_OPENED}, writes bids for small suppliers. We
            read the buyer&apos;s invitation, write the bid and fill in every form. The supplier ticks
            one sheet, signs <span className="nw">and sends.</span>
          </p>
          <p>
            The company is named after Churchtown, the part of Southport where I have lived most of my
            life. My interests, past and present, are on the{" "}
            <Link href="/disclosure">disclosure page</Link>.
          </p>
          <figure className="out-work">
            <Image
              src="/images/about/damian-rspb-marshside.webp"
              alt="Damian Roche at RSPB Marshside, Southport"
              width={480}
              height={480}
              sizes="120px"
            />
            <figcaption>
              <b>Outside work</b>RSPB Marshside, Southport.
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
