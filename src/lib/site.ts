// Placeholder contact details — replace with the real ones.
export const contact = {
  phone: "+49 30 1234 5678",
  phoneHref: "+493012345678",
  email: "info@huurbaken.com",
  // Office hours are translated: see `contact.hours` in src/i18n/dictionaries.
  address: "Friedrichstraße 100, Berlin",
};

// Placeholder social profiles — replace "#" with the real URLs.
export const socials = {
  facebook: "#",
  twitter: "#",
  youtube: "#",
  linkedin: "#",
};

// Paths are locale-free; prefix them with `localizePath()` from src/i18n/config.

// Owner login and registration (UI only for now; authentication is not wired up yet).
export const loginHref = "/login";
export const registerHref = "/register";
// Signed-in owner area (protected by the proxy, see src/lib/auth/access.ts).
export const accountHref = "/account";
// The owner's own submissions ("My properties").
export const myPropertiesHref = "/account/properties";
// Public eligibility check, and the (login-required) property submission form.
export const eligibilityHref = "/eligibility";
export const sellHref = "/sell-your-property";

// Primary call to action. Points at the contact section until the
// /sell-your-property inquiry form exists.
export const primaryCtaHref = "/#contact";

// Homepage anchors plus real pages; switch anchors to routes as pages are added.
// Labels live in the dictionaries under `nav.links.<key>`.
export const navLinks = [
  { key: "home", href: "/#top" },
  { key: "howItWorks", href: "/#how-it-works" },
  { key: "whatWeBuy", href: "/#what-we-buy" },
  { key: "about", href: "/#about" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/#contact" },
] as const;
