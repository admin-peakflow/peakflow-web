import Link from "next/link";

/** Závěrečná výzva anglických stránek (PF-1011). */
export function EnCta() {
  return (
    <section className="wrap wrapTight" style={{ paddingBottom: 112, paddingTop: 0 }} data-track-location="final_cta">
      <div className="ctaBand" data-hide-cta-bar>
        <div>
          <h2 className="ctaTitle">Show us one process.</h2>
          <p className="ctaBody">
            In 30 minutes we will tell you whether it is worth automating and where to start. No
            sales deck, no commitment.
          </p>
        </div>
        <div className="ctaActions">
          <Link href="/en/contact/" className="btn btnDark" data-cta>
            Book 30 minutes
          </Link>
        </div>
      </div>
    </section>
  );
}
