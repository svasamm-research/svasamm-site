import Link from "next/link";

// "Where is your business?" (Mithun, 31 Dec 2026, svasamm#158: make an impact outside India). One band, the same words on
// the home page, every worldwide page and Contact. The three to four weeks are the onboarding note's (lib/global-pages.ts).
export default function Lands({ h = "Outside India?" }: { h?: string }) {
  return (
    <div className="ct-world">
      <div>
        <h2>{h}</h2>
        <p>
          Yes, we serve businesses in other countries too. Your currency, tax and payroll rules are set up during
          onboarding, in three to four weeks. See <Link href="/erp-software">software for any country</Link>, or your own country&apos;s page.
          Do you run a rice mill? Read about <Link href="/rice-mill-software">software for private rice mills</Link>.
        </p>
      </div>
      <div className="ct-lands">
        <Link href="/ae">United Arab Emirates</Link>
        <Link href="/sa">Saudi Arabia</Link>
        <Link href="/sg">Singapore</Link>
        <Link href="/uk">United Kingdom</Link>
      </div>
    </div>
  );
}
