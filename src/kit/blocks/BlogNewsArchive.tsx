import { useId, useState } from "react"

import {
  Badge,
  Button,
  Card,
  cx,
  type ImageAsset,
  Media,
  Pagination,
  Section,
  SectionHeader,
  type Surface,
  Tag,
} from "../ds"
import type { LinkItem } from "./types"

export const blogNewsArchiveVariations = ["grid", "list", "featured", "sidebar", "masonry"] as const
export type BlogNewsArchiveVariation = (typeof blogNewsArchiveVariations)[number]

export type BlogPost = {
  title: string
  href: string
  excerpt?: string
  category?: string
  // Shown as written ("May 12, 2026"); dateTime is the machine-readable value ("2026-05-12").
  date?: string
  dateTime?: string
  tags?: string[]
  // Grid, featured and masonry show it. In masonry, posts without an image render as text entries.
  image?: ImageAsset
}

export type BlogPagination = {
  // 1-based.
  page: number
  total: number
  // URL with a {page} placeholder ("/blog?page={page}"). Without it, the controls are buttons that call onPageChange.
  pageHref?: string
}

export type BlogNewsArchiveProps = {
  id?: string
  surface?: Surface
  variation?: BlogNewsArchiveVariation
  eyebrow?: string
  title: string
  headingLevel?: "h1" | "h2"
  description?: string
  // The posts of the current page, from the CMS.
  posts: BlogPost[]
  pagination?: BlogPagination
  onPageChange?: (page: number) => void
  // Featured variation: the link under the first post.
  readMoreLabel?: string
  // Sidebar variation. Categories and tags filter the given posts in the browser.
  categories?: string[]
  tags?: string[]
  recentPosts?: LinkItem[]
  categoriesLabel?: string
  tagsLabel?: string
  recentLabel?: string
  // The live result count after filtering: "3 posts".
  resultLabel?: (count: number) => string
  // Shown when the filters leave no posts.
  emptyLabel?: string
}

type ItemHeading = "h2" | "h3"

const linkClasses =
  "rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"

function PostMeta({ post }: { post: BlogPost }) {
  if (!post.category && !post.date) return null
  return (
    <div className="flex items-center gap-8">
      {post.category ? <Badge>{post.category}</Badge> : null}
      {post.date ? (
        <time className="type-caption text-text-secondary" dateTime={post.dateTime}>
          {post.date}
        </time>
      ) : null}
    </div>
  )
}

// A post without a card: meta row, H4 title link, excerpt.
function PostEntry({ post, as: Title, className }: { post: BlogPost; as: ItemHeading; className?: string }) {
  return (
    <article className={cx("flex flex-col gap-8 py-24", className)}>
      <PostMeta post={post} />
      <Title className="type-h4">
        <a className={linkClasses} href={post.href}>
          {post.title}
        </a>
      </Title>
      {post.excerpt ? <p className="type-body-m text-text-secondary">{post.excerpt}</p> : null}
    </article>
  )
}

function PostCard({ post, as, className }: { post: BlogPost; as: ItemHeading; className?: string }) {
  return (
    <Card
      className={className}
      description={post.excerpt}
      eyebrow={post.category}
      href={post.href}
      media={<Media className="h-full" image={post.image ?? { alt: "" }} ratio="auto" rounded={false} />}
      title={post.title}
      titleAs={as}
    />
  )
}

function FilterButton({
  label,
  pressed,
  onToggle,
}: {
  label: string
  pressed: boolean
  onToggle: () => void
}) {
  return (
    <Button aria-pressed={pressed} icon={pressed ? "check" : undefined} iconPosition="right" onClick={onToggle} variant="link">
      {label}
    </Button>
  )
}

export function BlogNewsArchive({
  id,
  surface = "page",
  variation = "grid",
  headingLevel = "h2",
  eyebrow,
  title,
  description,
  posts,
  pagination,
  onPageChange,
  readMoreLabel = "Read article",
  categories = [],
  tags = [],
  recentPosts = [],
  categoriesLabel = "Categories",
  tagsLabel = "Tags",
  recentLabel = "Recent posts",
  resultLabel = (count) => `${count} ${count === 1 ? "post" : "posts"}`,
  emptyLabel = "No posts match these filters.",
}: BlogNewsArchiveProps) {
  const headingId = useId()
  const itemHeading: ItemHeading = headingLevel === "h1" ? "h2" : "h3"
  const [activeCategory, setActiveCategory] = useState<string>()
  const [activeTag, setActiveTag] = useState<string>()
  const [page, setPage] = useState(pagination?.page ?? 1)

  const shown =
    variation === "sidebar"
      ? posts.filter(
          (post) =>
            (!activeCategory || post.category === activeCategory) && (!activeTag || post.tags?.includes(activeTag)),
        )
      : posts

  const pager = pagination ? (
    <div className="flex justify-center">
      {(["numbered", "compact"] as const).map((type) => (
        <Pagination
          className={type === "numbered" ? "hidden md:block" : "md:hidden"}
          getHref={pagination.pageHref ? (p) => pagination.pageHref!.replace("{page}", String(p)) : undefined}
          key={type}
          onChange={(p) => {
            setPage(p)
            onPageChange?.(p)
          }}
          page={pagination.pageHref ? pagination.page : page}
          total={pagination.total}
          type={type}
        />
      ))}
    </div>
  ) : null

  let content
  if (variation === "list" || variation === "sidebar") {
    const list = (
      <ul className="flex flex-col">
        {shown.map((post) => (
          <li className={cx(variation === "list" && "border-t border-border-default first:border-t-0")} key={post.href}>
            <PostEntry as={itemHeading} post={post} />
          </li>
        ))}
      </ul>
    )
    content =
      variation === "list" ? (
        list
      ) : (
        <div className="flex flex-col gap-32 md:flex-row md:items-start md:gap-72">
          <div className="min-w-0 flex-1">
            <p aria-live="polite" className="sr-only">
              {resultLabel(shown.length)}
            </p>
            {shown.length > 0 ? list : <p className="type-body-m py-24 text-text-secondary">{emptyLabel}</p>}
          </div>
          <aside aria-label={categoriesLabel} className="flex flex-col gap-12 md:w-xs md:shrink-0">
            {categories.length > 0 ? (
              <>
                <h3 className="type-label-l">{categoriesLabel}</h3>
                <ul className="flex flex-col items-start gap-12">
                  {categories.map((category) => (
                    <li key={category}>
                      <FilterButton
                        label={category}
                        onToggle={() => setActiveCategory(activeCategory === category ? undefined : category)}
                        pressed={activeCategory === category}
                      />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {recentPosts.length > 0 ? (
              <>
                <hr aria-hidden="true" className="w-full border-0 border-t border-border-default" />
                <h3 className="type-label-l">{recentLabel}</h3>
                <ul className="flex flex-col gap-12">
                  {recentPosts.map((post) => (
                    <li key={post.href}>
                      <a className={cx("type-body-m", linkClasses)} href={post.href}>
                        {post.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {tags.length > 0 ? (
              <>
                <hr aria-hidden="true" className="w-full border-0 border-t border-border-default" />
                <h3 className="type-label-l">{tagsLabel}</h3>
                <ul className="flex flex-wrap gap-8">
                  {tags.map((tag) => {
                    const pressed = activeTag === tag
                    return (
                      <li key={tag}>
                        <button
                          aria-pressed={pressed}
                          className="flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                          onClick={() => setActiveTag(pressed ? undefined : tag)}
                          type="button"
                        >
                          <Tag label={tag} variant={pressed ? "colored" : "default"} />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </>
            ) : null}
          </aside>
        </div>
      )
  } else if (variation === "masonry") {
    content = (
      <ul className="columns-1 gap-24 md:columns-3">
        {shown.map((post) => (
          <li className="mb-24 break-inside-avoid last:mb-0 md:last:mb-24" key={post.href}>
            {post.image ? <PostCard as={itemHeading} post={post} /> : <PostEntry as={itemHeading} post={post} />}
          </li>
        ))}
      </ul>
    )
  } else {
    const [first, ...rest] = shown
    const featured = variation === "featured" && first
    const gridPosts = featured ? rest : shown
    content = (
      <div className="flex flex-col gap-48">
        {featured ? (
          <article className="grid items-center gap-24 md:grid-cols-2 md:gap-48">
            <Media image={first.image ?? { alt: "" }} ratio="3/2" />
            <div className="flex flex-col items-start gap-16">
              {first.category ? <Badge>{first.category}</Badge> : null}
              {itemHeading === "h2" ? (
                <h2 className="type-h3">{first.title}</h2>
              ) : (
                <h3 className="type-h3">{first.title}</h3>
              )}
              {first.excerpt ? <p className="type-body-m text-text-secondary">{first.excerpt}</p> : null}
              <Button href={first.href} variant="link">
                {readMoreLabel}
                <span className="sr-only">: {first.title}</span>
              </Button>
            </div>
          </article>
        ) : null}
        <ul className="grid gap-24 md:grid-cols-3">
          {gridPosts.map((post) => (
            <li key={post.href}>
              <PostCard as={itemHeading} post={post} />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader
          description={description}
          eyebrow={eyebrow}
          headingId={headingId}
          headingLevel={headingLevel}
          title={title}
        />
        {content}
        {pager}
      </div>
    </Section>
  )
}
