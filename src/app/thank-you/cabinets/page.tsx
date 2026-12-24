import type { Metadata } from "next";
import { Archivo_Black, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { ColorPicker, StickyBar } from "./widgets";
import "./thank-you.css";

/* eslint-disable @next/next/no-img-element */

// Where Meta lead form people land. The form asks for a call time, so the page
// says Junior calls "at the time you picked".
export const metadata: Metadata = {
  title: "You're All Set",
  description: "Your cabinet request is in. Junior will call you at the time you picked.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://hrccoatingsco.com/thank-you/cabinets" },
};

const archivoBlack = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-archivo-black", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-plex-mono", display: "swap" });

export default function CabinetThankYouPage() {
  return (
    <div className={`ty ${archivoBlack.variable} ${plexMono.variable}`}>
      <Script id="meta-pixel-lead" strategy="afterInteractive">
        {`
          if (typeof fbq === 'function') {
            fbq('track', 'Lead', { content_name: 'Cabinet Estimate Request' });
          }
        `}
      </Script>
<header className="hero"><div className="bg"></div>
  <div className="top"><img src="/images/thank-you-cabinets/logo.png" alt="HRCCoatings" /><span>LICENSED &middot; CSLB #1158346</span></div>
  <div className="w">
    <div className="live"><i></i>REQUEST RECEIVED</div>
    <h1>Junior is about to <span className="o">call you.</span></h1>
    <span className="num">(619) 289-3908</span>
    <div className="card"><img src="/images/thank-you-cabinets/junior_face.jpg" alt="Junior" /><div><b>This is who&apos;s calling.</b><span>Junior, owner of HRCCoatings. No call center, no salesman. He calls at the time you picked.</span></div></div>
    <a className="btn b-or" href="sms:+16192893908?&body=Hi%20Junior%2C%20here%20are%20photos%20of%20my%20kitchen%3A"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>Text Junior my photos</a>
    <a className="btn b-wh" href="/junior-hrccoatings.vcf" download="Junior-HRCCoatings.vcf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>Save Junior&apos;s number</a>
  </div>
</header>

<div className="bar"><div><span>LICENSED CSLB #1158346</span><span>/</span><span>600+ SAN DIEGO PROJECTS</span><span>/</span><span>2-YEAR WRITTEN WARRANTY</span><span>/</span><span>SAMPLE DOOR BEFORE WE START</span><span>/</span><span>LICENSED CSLB #1158346</span><span>/</span><span>600+ SAN DIEGO PROJECTS</span><span>/</span><span>2-YEAR WRITTEN WARRANTY</span><span>/</span><span>SAMPLE DOOR BEFORE WE START</span><span>/</span></div></div>

<section><div className="w">
  <div className="lab">{"// 01 What happens next"}</div>
  <h2>No pressure. <span className="o">No surprises.</span></h2>
  <p className="sub">The exact process for every kitchen. You can stop at any step.</p>
  <ol className="st">
    <li className="now"><span className="n">01</span><div><b>Junior calls you <span className="pill">NEXT</span></b><span>5 minutes. Your kitchen, your colors, your timeline.</span></div></li>
    <li><span className="n">02</span><div><b>You text 2 or 3 photos</b><span>We give you a real price range. No home visit needed to start.</span></div></li>
    <li><span className="n">03</span><div><b>See your kitchen in new colors</b><span>Renderings of your own cabinets before you decide anything.</span></div></li>
    <li><span className="n">04</span><div><b>We spray a sample door</b><span>One of your real doors in your color. You live with it. We start only once you love it.</span></div></li>
  </ol>
</div></section>

<section style={{ background: "#fff" }}><div className="w">
  <div className="lab">{"// 02 See it first"}</div>
  <h2>Tap a color. <span className="o">Watch it change.</span></h2>
  <p className="sub">Real renderings of a Rancho Santa Fe kitchen we refinished.</p>
  <ColorPicker />
  <div className="box"><h3>Want this for <span style={{ color: "var(--or)" }}>your</span> kitchen?</h3><p>Text us 2 or 3 photos. We&apos;ll render your own cabinets in the colors you&apos;re thinking about.</p>
  <a className="btn b-or" href="sms:+16192893908?&body=Hi%20Junior%2C%20here%20are%20photos%20of%20my%20kitchen%3A"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>Text Junior my photos</a></div>
</div></section>

<section className="dk"><div className="w">
  <div className="lab">{"// 03 During the job"}</div>
  <h2>Your house <span className="o">stays protected.</span></h2>
  <p className="sub">Real photos from the Rancho Santa Fe job. This is what your kitchen looks like while we work.</p>
  <div className="jp">
    <figure className="big"><img loading="lazy" src="/images/thank-you-cabinets/p_IMG_2049_14.0.jpg" alt="" /><figcaption>Spraying on site, everything masked</figcaption></figure>
    <figure><img loading="lazy" src="/images/thank-you-cabinets/p_IMG_1935_5.0.jpg" alt="" /><figcaption>Appliances and walls sealed off</figcaption></figure>
    <figure><img loading="lazy" src="/images/thank-you-cabinets/p_IMG_2048_24.0.jpg" alt="" /><figcaption>Every door labeled and sprayed on racks</figcaption></figure>
  </div>
  <div className="fact"><b>95</b><span>pieces in Ricco&apos;s kitchen. Doors, drawers and boxes done in 7 work days.</span></div>
</div></section>

<section><div className="w">
  <div className="lab">{"// 04 Your proposal"}</div>
  <h2>Everything <span className="o">in writing.</span></h2>
  <p className="sub">What an HRCCoatings proposal looks like. No vague one-liners.</p>
  <div className="doc">
    <div className="hd"><img src="/images/thank-you-cabinets/logo.png" alt="" /><span>PROPOSAL HRC-2026-1<span className="blur">29</span><br />CSLB #1158346</span></div>
    <div className="bd">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><h4>Cabinet Refinishing</h4><span className="stamp">SAMPLE</span></div>
      <div className="to">Prepared for <span className="blur">Jennifer Smith</span>, San Diego</div>
      <div className="th"><img loading="lazy" src="/images/thank-you-cabinets/before.jpg" alt="" /><img loading="lazy" src="/images/thank-you-cabinets/greige.jpg" alt="" /><img loading="lazy" src="/images/thank-you-cabinets/black.jpg" alt="" /></div>
      <div className="cap">Your kitchen, rendered in your top colors</div>
      <div className="li"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Doors and drawers labeled, removed, sprayed</div>
      <div className="li"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Degrease, sand, bonding primer</div>
      <div className="li"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Factory-style sprayed finish</div>
      <div className="li"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Sample door approved before we start</div>
      <div className="li"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Reinstalled, aligned, cleaned up</div>
      <div className="li" style={{ border: "0" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>2-year written warranty</div>
      <div className="tot"><span>PROJECT TOTAL</span><b className="blur">$8,450</b></div>
    </div>
  </div>
</div></section>

<section style={{ background: "#fff" }}><div className="w">
  <div className="lab">{"// 05 From the homeowner"}</div>
  <h2>Don&apos;t take <span className="o">my word for it.</span></h2>
  <div className="q"><div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>&quot;It&apos;s rare when you find a contractor that has the attention to detail that you would have yourself.&quot;</p><div className="by">Ricco &middot; Rancho Santa Fe</div></div>
  <div className="q"><p>&quot;I got 4 or 5 quotes. A couple were pretty extreme on the high end. What won me over was the genuine, down-to-earth nature the entire way through.&quot;</p><div className="by">Ricco &middot; Rancho Santa Fe</div></div>
  <div className="vid"><video controls playsInline preload="none" poster="/images/thank-you-cabinets/ricco-poster.jpg" aria-label="Ricco's full review"><source src="/videos/ricco-cabinet-review.mp4" type="video/mp4" /></video></div>
  <div className="cap" style={{ marginTop: "28px" }}>Another San Diego cabinet job</div>
  <div className="ba"><figure><img loading="lazy" src="/images/thank-you-cabinets/ba_before.jpg" alt="Before" /><figcaption>BEFORE</figcaption></figure><figure><img loading="lazy" src="/images/thank-you-cabinets/ba_after.jpg" alt="After" /><figcaption>AFTER</figcaption></figure></div>
</div></section>

<section className="dk"><div className="w">
  <div className="lab">{"// 06 By the numbers"}</div>
  <h2>Built to <span className="o">last.</span></h2>
  <div className="stats"><div><b>600+</b><span>San Diego projects</span></div><div><b>2 YR</b><span>Written warranty</span></div><div><b>1 DOOR</b><span>Sampled first</span></div><div><b>CSLB</b><span>#1158346</span></div></div>
</div></section>

<section><div className="w">
  <div className="lab">{"// 07 Straight answers"}</div>
  <h2>What people <span className="o">ask Junior.</span></h2>
  <div className="faq">
    <details><summary>What if I don&apos;t like the color?</summary><p>That&apos;s why we spray one of your real doors first. You hang it in your kitchen and live with it. We only start once you love it.</p></details>
    <details><summary>Will it chip or peel?</summary><p>Every piece is degreased, sanded and primed with a bonding primer before the sprayed finish. Every project comes with a 2-year written warranty.</p></details>
    <details><summary>How long does it take?</summary><p>Most kitchens are done in about a week. Ricco&apos;s 95-piece kitchen took 7 work days.</p></details>
    <details><summary>How much do I pay up front?</summary><p>California law caps a contractor&apos;s down payment at $1,000 or 10% of the job, whichever is less. We follow it.</p></details>
    <details><summary>Are you licensed?</summary><p>Yes. CSLB #1158346. You can look us up yourself on the state&apos;s website.</p></details>
  </div>
  <a className="verify" href="https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx" target="_blank" rel="noopener">VERIFY OUR LICENSE ON CSLB.CA.GOV &rarr;</a>
</div></section>

<footer>HRCCOATINGS &middot; SAN DIEGO &middot; CSLB #1158346<br /><br />(619) 289-3908</footer>
<StickyBar><a className="btn b-or" href="sms:+16192893908?&body=Hi%20Junior%2C%20here%20are%20photos%20of%20my%20kitchen%3A"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>Text Junior your kitchen photos</a></StickyBar>
    </div>
  );
}
