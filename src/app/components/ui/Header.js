"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CartButton from "@/app/components/ui/CartButton";

const navItems = [
  { href: "/events", label: "Events" },
  { href: "/videos", label: "Videos" },
  // { href: "/tickets", label: "Tickets" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const pathname = usePathname();

  // Tells screen readers which menu link is the page the visitor is on.
  const currentProps = (href) =>
    pathname === href || pathname.startsWith(`${href}/`) ? { "aria-current": "page" } : {};

  const closeMenu = () => setMenuOpen(false);

  // Let keyboard users close the mobile menu with Escape and return focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <nav className={menuOpen ? "nav-open" : ""} aria-label="Main">
      <Link className="nav-logo" href="/" onClick={closeMenu} aria-label="GMT home">
        <span aria-hidden="true"></span>
        GMT
      </Link>

      <button
        ref={toggleRef}
        type="button"
        className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>

      <div
        id="primary-navigation"
        className={`nav-menu ${menuOpen ? "is-open" : ""}`}
      >
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={closeMenu} {...currentProps(item.href)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        {/* <Link
          href="/shop"
          className="nav-cta nav-cta-mobile"
          onClick={closeMenu}
          {...currentProps("/shop")}
        >
          Shop Merch
        </Link>
        <CartButton className="nav-cart-button nav-cart-button-mobile" onClick={closeMenu} mobile /> */}
      </div>

      {/* <div className="nav-actions">
        <CartButton className="nav-cart-button nav-cart-button-desktop" onClick={closeMenu} />
        <Link
          href="/shop"
          className="nav-cta nav-cta-desktop"
          onClick={closeMenu}
          {...currentProps("/shop")}
        >
          Shop Merch
        </Link>
      </div> */}
    </nav>
  );
}
