import Link from "next/link";
import Wordmark from "./Wordmark";
import { NAP } from "@/lib/site";

/** The foot of every page: the wordmark, then the company as a letterhead prints it, then the legal links. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div>
        <span className="wm">
          <Wordmark />
        </span>
        <br />© {year} {NAP.legalName}
      </div>
      <p className="co">
        <span className="fl">Registered in England and Wales, company number {NAP.companyNumber}.</span>{" "}
        <span className="fl">
          Registered office: {NAP.streetAddress}, {NAP.addressLocality}, {NAP.postalCode}.
        </span>
        <br />
        <span className="fl s">VAT number {NAP.vatId}.</span>{" "}
        <span className="fl s">ICO registration {NAP.icoNumber}.</span>
        <span className="lg">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclosure">Disclosure</Link>
          <a href="https://www.linkedin.com/in/damian-roche/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </span>
      </p>
    </footer>
  );
}
