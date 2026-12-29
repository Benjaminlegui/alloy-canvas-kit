import { type FormEvent, useId, useMemo, useState } from "react";

import {
  Button,
  Heading,
  Icon,
  Input,
  Section,
  SectionHeader,
  Select,
  type Surface,
  Tag,
} from "../ds";

export const jobListingVariations = [
  "list",
  "filters",
  "cards",
  "expandable",
  "apply",
] as const;
export type JobListingVariation = (typeof jobListingVariations)[number];

export type JobItem = {
  // Sent with the application form as "job". Falls back to the title.
  id?: string;
  title: string;
  department: string;
  location: string;
  // Shown when the row is expanded.
  description?: string;
  href?: string;
};

export type JobListingLabels = {
  viewRole: string;
  department: string;
  location: string;
  allDepartments: string;
  allLocations: string;
  // "{count} open roles"; {count} is replaced.
  count: string;
  noResults: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  apply: string;
};

export type JobListingProps = {
  id?: string;
  surface?: Surface;
  variation?: JobListingVariation;
  eyebrow?: string;
  title: string;
  headingLevel?: "h1" | "h2";
  description?: string;
  jobs: JobItem[];
  // The row open on load in the expandable and apply variations.
  defaultOpenIndex?: number;
  // Where the inline application form posts to.
  action?: string;
  method?: "post" | "get";
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  labels?: Partial<JobListingLabels>;
};

const defaultLabels: JobListingLabels = {
  viewRole: "View role",
  department: "Department",
  location: "Location",
  allDepartments: "All departments",
  allLocations: "All locations",
  count: "{count} open roles",
  noResults: "No roles match these filters.",
  name: "Name",
  namePlaceholder: "Jane Doe",
  email: "Email",
  emailPlaceholder: "jane@company.com",
  apply: "Apply",
};

const unique = (values: string[]) =>
  [...new Set(values)].sort((a, b) => a.localeCompare(b));

export function JobListing({
  id,
  surface = "page",
  variation = "list",
  headingLevel = "h2",
  jobs,
  defaultOpenIndex,
  action,
  method = "post",
  onSubmit,
  labels,
  ...header
}: JobListingProps) {
  const headingId = useId();
  const text = { ...defaultLabels, ...labels };
  const itemLevel = headingLevel === "h1" ? "h2" : "h3";
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [open, setOpen] = useState<number | undefined>(defaultOpenIndex);

  const departments = useMemo(
    () => unique(jobs.map((job) => job.department)),
    [jobs],
  );
  const locations = useMemo(
    () => unique(jobs.map((job) => job.location)),
    [jobs],
  );
  const filtering = variation === "filters";
  const shown = filtering
    ? jobs.filter(
        (job) =>
          (!department || job.department === department) &&
          (!location || job.location === location),
      )
    : jobs;
  const expandable = variation === "expandable" || variation === "apply";

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      <div className="flex flex-col gap-32 md:gap-48">
        <div className="flex flex-col gap-24 md:flex-row md:items-start md:justify-between md:gap-48">
          <SectionHeader
            {...header}
            headingId={headingId}
            headingLevel={headingLevel}
          />
          {filtering ? (
            <div className="grid w-full gap-16 md:max-w-2xl md:grid-cols-2">
              <Select
                label={text.department}
                onChange={(event) => setDepartment(event.target.value)}
                options={departments.map((value) => ({ value, label: value }))}
                placeholder={text.allDepartments}
                placeholderSelectable
                value={department}
              />
              <Select
                label={text.location}
                onChange={(event) => setLocation(event.target.value)}
                options={locations.map((value) => ({ value, label: value }))}
                placeholder={text.allLocations}
                placeholderSelectable
                value={location}
              />
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-16">
          {filtering ? (
            <p
              aria-live="polite"
              className="type-body-s text-text-secondary on-dark:text-inverse-text-hover"
            >
              {shown.length
                ? text.count.replace("{count}", String(shown.length))
                : text.noResults}
            </p>
          ) : null}

          {variation === "cards" ? (
            <ul className="grid gap-24 md:grid-cols-2">
              {shown.map((job) => (
                <li key={job.id ?? job.title}>
                  <article className="flex h-full flex-col items-start gap-16 rounded-lg border border-border-default bg-surface p-24 text-text-primary">
                    <Heading as={itemLevel} size="h5">
                      {job.title}
                    </Heading>
                    <JobTags job={job} />
                    <ViewRole job={job} label={text.viewRole} />
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="border-t border-border-default">
              {shown.map((job, index) => (
                <li
                  className="border-b border-border-default"
                  key={job.id ?? job.title}
                >
                  {expandable ? (
                    <ExpandableJob
                      action={action}
                      job={job}
                      labels={text}
                      level={itemLevel}
                      method={method}
                      onSubmit={onSubmit}
                      onToggle={() =>
                        setOpen(open === index ? undefined : index)
                      }
                      open={open === index}
                      withForm={variation === "apply"}
                    />
                  ) : (
                    <article className="flex flex-col items-start gap-16 py-24 md:flex-row md:items-center md:gap-24">
                      <Heading
                        as={itemLevel}
                        className="min-w-0 md:flex-1"
                        size="h5"
                      >
                        {job.title}
                      </Heading>
                      <JobTags job={job} />
                      <ViewRole job={job} label={text.viewRole} />
                    </article>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}

function JobTags({ job }: { job: JobItem }) {
  return (
    <ul className="flex flex-wrap gap-8">
      <li>
        <Tag label={job.department} />
      </li>
      <li>
        <Tag label={job.location} />
      </li>
    </ul>
  );
}

function ViewRole({ job, label }: { job: JobItem; label: string }) {
  if (!job.href) return null;
  return (
    <Button
      aria-label={`${label}: ${job.title}`}
      href={job.href}
      size="small"
      variant="link"
    >
      {label}
    </Button>
  );
}

function ExpandableJob({
  job,
  open,
  onToggle,
  level,
  withForm,
  labels,
  action,
  method,
  onSubmit,
}: {
  job: JobItem;
  open: boolean;
  onToggle: () => void;
  level: "h2" | "h3";
  withForm: boolean;
  labels: JobListingLabels;
  action?: string;
  method: "post" | "get";
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const panelId = useId();
  const Level = level;
  return (
    <article>
      <Level className="type-h5">
        <button
          aria-controls={panelId}
          aria-expanded={open}
          className="flex w-full flex-col items-start gap-12 py-24 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring md:flex-row md:items-center md:gap-24"
          onClick={onToggle}
          type="button"
        >
          <span className="min-w-0 md:flex-1">{job.title}</span>
          <span className="flex flex-wrap gap-8">
            <Tag label={job.department} />
            <Tag label={job.location} />
          </span>
          <Icon
            name={open ? "keyboard-arrow-up" : "keyboard-arrow-down"}
            size={20}
          />
        </button>
      </Level>
      <div className="-mt-8 flex flex-col gap-16 pb-24 md:mt-0" hidden={!open} id={panelId}>
        {job.description ? (
          <p className="type-body-m text-text-secondary on-dark:text-inverse-text-hover">
            {job.description}
          </p>
        ) : null}
        {withForm ? (
          <form
            action={action}
            className="flex flex-col gap-12 md:flex-row md:items-end"
            method={method}
            onSubmit={onSubmit}
          >
            <input name="job" type="hidden" value={job.id ?? job.title} />
            <Input
              autoComplete="name"
              className="md:flex-1"
              label={labels.name}
              name="name"
              placeholder={labels.namePlaceholder}
              required
            />
            <Input
              autoComplete="email"
              className="md:flex-1"
              label={labels.email}
              name="email"
              placeholder={labels.emailPlaceholder}
              required
              type="email"
            />
            <Button
              aria-label={`${labels.apply}: ${job.title}`}
              className="self-stretch md:self-auto"
              type="submit"
            >
              {labels.apply}
            </Button>
          </form>
        ) : null}
      </div>
    </article>
  );
}
