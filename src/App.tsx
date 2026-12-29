import type { ReactNode } from "react"
import { SiteFooter, SiteHeader } from "./kit/layout"
import { pages } from "./pages"

// What every page shares: the skip link, the header and the footer. The links come from the project's pages.
const links = pages.map(({ path, title }) => ({ label: title, href: path }))

export default function App({ path, children }: { path: string; children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-16 focus:top-16 focus:z-50 focus:rounded-sm focus:bg-primary-default focus:px-16 focus:py-8 focus:type-label-m focus:text-primary-on"
      >
        Skip to content
      </a>
      {/* The key starts the header afresh on each page, with its menu closed. */}
      <SiteHeader key={path} brandName="Your brand" homeHref="/" items={links} />
      <main id="main">{children}</main>
      <SiteFooter brandName="Your brand" homeHref="/" variation="minimal" links={links} copyright="© Your brand" />
    </>
  )
}
