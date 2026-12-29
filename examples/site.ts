import type { Action } from "../src/kit"
import type { CookieConsentProps } from "../src/kit/blocks"
import type { SiteFooterProps } from "../src/kit/layout"
import type { NavItem } from "../src/kit/layout"

export const site = {
  name: "Client Name",
  baseUrl: "https://www.example.com",
  locale: "en_US",
  defaultOgImage: "/og/default.jpg",
}

// The header's links and actions, rendered once by SiteLayout. An item with columns opens a mega menu panel.
export const siteNav: { items: NavItem[]; secondaryAction?: Action; primaryAction?: Action } = {
  items: [
    {
      label: "Product",
      columns: [
        {
          title: "Product",
          links: [
            { label: "Projects", href: "/product/projects" },
            { label: "Docs", href: "/docs" },
            { label: "Goals", href: "/product/goals" },
          ],
        },
        {
          title: "Solutions",
          links: [
            { label: "Engineering", href: "/solutions/engineering" },
            { label: "Marketing", href: "/solutions/marketing" },
            { label: "Operations", href: "/solutions/operations" },
          ],
        },
        {
          title: "Resources",
          links: [
            { label: "Blog", href: "/blog" },
            { label: "Guides", href: "/guides" },
            { label: "Help center", href: "/help" },
          ],
        },
      ],
    },
    { label: "Solutions", href: "/solutions" },
    { label: "Pricing", href: "/pricing" },
    { label: "Resources", href: "/resources" },
  ],
  secondaryAction: { label: "Sign in", href: "/sign-in" },
  primaryAction: { label: "Get started", href: "/get-started" },
}

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Security", href: "/security" },
]

// The footer's content, rendered once by SiteLayout. The copyright year is added there.
export const siteFooter: Omit<SiteFooterProps, "copyright" | "brandName"> & { legalName: string } = {
  legalName: site.name,
  tagline: "The calm way to run your team’s work.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Changelog", href: "/changelog" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    { title: "Legal", links: legalLinks },
  ],
  // The single row of the minimal footer.
  links: [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
    legalLinks[0],
  ],
  social: [
    { label: "Share", href: "https://www.example.com/share", icon: "share" },
    { label: "Email us", href: "mailto:hello@example.com", icon: "mail" },
    { label: "Copy link", href: "https://www.example.com", icon: "link" },
  ],
}

// The cookie notice, rendered once by SiteLayout on every page, fixed to the screen. Remove it if the site sets no
// optional cookies. Load analytics or marketing scripts from onChange, only for the categories the visitor allows.
export const siteCookies: CookieConsentProps | null = {
  variation: "bottom-bar",
  title: "We use cookies",
  description: "We use essential cookies to run the site and optional ones to understand how it is used.",
  categories: [
    { id: "essential", label: "Essential", description: "Needed for the site to work.", required: true },
    { id: "analytics", label: "Analytics", description: "Help us see which pages people use." },
    { id: "marketing", label: "Marketing", description: "Measure campaigns on other sites." },
  ],
}
