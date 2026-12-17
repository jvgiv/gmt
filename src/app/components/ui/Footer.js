import React from 'react'
import Link from 'next/link'

const NewTab = () => <span className="sr-only"> (opens in new tab)</span>

export default function Footer() {
  return (
    <footer>
  <div className="footer-inner">
    <div>
      <span className="footer-brand-name">Greatest Media Team</span>
      <p className="footer-brand-tagline">Professional disc golf coverage and events since 2021. We film tournaments, host pro events, and create content for disc golf fans everywhere.</p>
      <div className="footer-social">
        <Link href="https://www.facebook.com/GreatestMediaTeam" target="_blank" rel="noopener noreferrer" aria-label="GMT on Facebook (opens in new tab)">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </Link>
        <Link href="https://www.instagram.com/greatestmediateam/" target="_blank" rel="noopener noreferrer" aria-label="GMT on Instagram (opens in new tab)">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" style={{fill:'#c9a227'}}/></svg>
        </Link>
        <Link href="https://www.youtube.com/@GreatestMediaTeam" target="_blank" rel="noopener noreferrer" aria-label="GMT on YouTube (opens in new tab)">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" style={{fill:'#c9a227'}}/></svg>
        </Link>
      </div>
    </div>
    {/* role="navigation" rather than <nav>: the site CSS styles every <nav> as the header */}
    <div role="navigation" aria-labelledby="footer-nav-title">
      <h2 id="footer-nav-title" className="footer-col-title">Navigate</h2>
      <ul className="footer-links">
        <li><Link href="/events">Events</Link></li>
        <li><Link href="/videos">Videos</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>
        <li><Link href="/shop">Shop</Link></li>
      </ul>
    </div>
    <div>
      <h2 className="footer-col-title">Events</h2>
      <ul className="footer-links">
        <li><Link href="https://www.discgolfscene.com/tournament/43rd_Annual_Dogwood_Crosstown_Classic_Presented_by_Batista_Grading_Inc_2026">43rd Annual Dogwood Crosstown Classic, Presented by Batista Grading Inc</Link></li>
        <li><Link href="https://www.discgolfscene.com/tournament/Sunshine_Open_at_501_and_Mile_Marker_63_Pros_Presented_by_Abreu_Karol_and_GMT_2026">Sunshine Open at 501 and Mile Marker 63 - Presented by Abreu Karol, and GMT</Link></li>
        <li><Link href="/events">All Events</Link></li>
      </ul>
    </div>
    <div>
      <h2 className="footer-col-title">Connect</h2>
      <ul className="footer-links">
        <li><Link href="https://www.facebook.com/GreatestMediaTeam" target="_blank" rel="noopener noreferrer">Facebook<NewTab /></Link></li>
        <li><Link href="https://www.instagram.com/greatestmediateam/" target="_blank" rel="noopener noreferrer">Instagram<NewTab /></Link></li>
        <li><Link href="https://www.youtube.com/@GreatestMediaTeam" target="_blank" rel="noopener noreferrer">YouTube<NewTab /></Link></li>
        <li><Link href="/contact/">Contact Us</Link></li>
      </ul>
    </div>
  </div>
  <div className="footer-bottom">
    <span className="footer-copy">© 2025 <span>Greatest Media Team</span>. All rights reserved.</span>
    <span className="footer-copy">Made for the love of <span>disc golf</span></span>
  </div>
</footer>
  )
}
