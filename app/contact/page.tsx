import JsonLd from "../components/JsonLd";
import OutLink from "../components/OutLink";
import SlimHero from "../components/SlimHero";
import { pageMeta } from "@/lib/seo";
import { CONTACT_DESCRIPTION, NAP } from "@/lib/site";
import { contactGraph } from "@/lib/schema";
import { INSTITRACE_CONTACT_URL } from "@/lib/institrace";
import { WELLTENDERED_CONTACT_URL } from "@/lib/welltendered";
import ContactForm from "./ContactForm";

export const metadata = pageMeta({
  title: "Contact",
  description: CONTACT_DESCRIPTION,
  path: "/contact",
});

/**
 * Three ways in (7 Dec 2026): a question about Institrace or about a bid goes to that business's own contact page,
 * which is set up to answer it; the company itself is Damian, by email, telephone or the form below.
 */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactGraph()} />

      <SlimHero
        eyebrow="Contact"
        title="Write to the company"
        lede="A line about you, your question and any dates that matter is enough to start."
      />

      <section className="routes">
        <article className="card route">
          <p className="k">About Institrace</p>
          <p>A demo, a sample or a question about a record goes to Institrace&apos;s own contact page.</p>
          <OutLink href={INSTITRACE_CONTACT_URL} className="more out">
            Institrace contact page
          </OutLink>
        </article>
        <article className="card route">
          <p className="k">About a bid</p>
          <p>
            Send the buyer&apos;s invitation through Well Tendered&apos;s form. We will say plainly if it is
            worth bidding.
          </p>
          <OutLink href={WELLTENDERED_CONTACT_URL} className="more out">
            Well Tendered contact page
          </OutLink>
        </article>
        <article className="card route">
          <p className="k">The company</p>
          <p>
            Damian Roche
            <br />
            <a href={`mailto:${NAP.emailDamian}`}>{NAP.emailDamian}</a>
          </p>
          <a className="more" href={`tel:${NAP.telephone}`}>
            {NAP.telephoneDisplay}
          </a>
        </article>
      </section>

      <section className="band" aria-labelledby="msg">
        <h2 id="msg">Send a message</h2>
        <ContactForm />
      </section>
    </>
  );
}
