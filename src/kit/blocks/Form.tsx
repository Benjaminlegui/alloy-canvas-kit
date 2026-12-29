import { type FormEvent, Fragment, useEffect, useId, useRef, useState } from "react"

import {
  Badge,
  Button,
  Checkbox,
  Heading,
  Icon,
  type IconName,
  type ImageAsset,
  Input,
  Media,
  RadioGroup,
  Reveal,
  Section,
  Select,
  type SelectOption,
  type Surface,
  Textarea,
  Toggle,
  cx,
} from "../ds"

export const formVariations = ["contact", "contact-page", "wizard", "sidebar", "full-width", "conditional"] as const
export type FormVariation = (typeof formVariations)[number]

export const formFieldTypes = ["text", "email", "tel", "url", "number", "textarea", "select", "checkbox", "radio", "toggle"] as const
export type FormFieldType = (typeof formFieldTypes)[number]

export type FormValue = string | boolean

// Shows a field only while another field has one of the given values. Hidden fields are not rendered, so they are
// neither validated nor submitted.
export type FormFieldRule = {
  field: string
  equals: FormValue | FormValue[]
}

// One field, as data: a project changes the fields without touching the markup.
export type FormField = {
  name: string
  label: string
  type: FormFieldType
  placeholder?: string
  hint?: string
  required?: boolean
  // Select and radio.
  options?: SelectOption[]
  // Half-width fields sit two per row from md up.
  width?: "full" | "half"
  autoComplete?: string
  defaultValue?: FormValue
  // Native constraints, checked by the browser on submit.
  pattern?: string
  minLength?: number
  maxLength?: number
  // Replaces the browser's own message when the field is invalid.
  errorMessage?: string
  showIf?: FormFieldRule
}

export type FormStep = {
  id: string
  // Short name in the step indicator ("Details").
  title: string
  fields: FormField[]
}

export type FormContactItem = {
  icon: IconName
  label: string
  href?: string
}

// The info column of the contact page and sidebar layouts.
export type FormAside = {
  title: string
  description?: string
  items?: FormContactItem[]
  image?: ImageAsset
}

export type FormProps = {
  id?: string
  surface?: Surface
  variation?: FormVariation
  title?: string
  description?: string
  headingLevel?: "h2" | "h3"
  // Single-page forms use fields; the wizard uses steps (fields is ignored when steps is set).
  fields?: FormField[]
  steps?: FormStep[]
  submitLabel: string
  // Wizard buttons.
  nextLabel?: string
  backLabel?: string
  aside?: FormAside
  // Submission is native: the browser posts to action. onSubmit runs after validation passes and may call
  // preventDefault to handle the data in the browser instead.
  action: string
  method?: "get" | "post"
  onSubmit?: (event: FormEvent<HTMLFormElement>, values: Record<string, FormValue>) => void
}

const emptyValue = (field: FormField): FormValue => field.defaultValue ?? (field.type === "checkbox" || field.type === "toggle" ? false : "")

const matches = (rule: FormFieldRule | undefined, values: Record<string, FormValue>) => {
  if (!rule) return true
  const current = String(values[rule.field] ?? "")
  const wanted = Array.isArray(rule.equals) ? rule.equals : [rule.equals]
  return wanted.some((value) => String(value) === current)
}

type Errors = Record<string, string>

// Runs the browser's constraint validation over the controls in a container and returns one message per field name.
function validate(container: HTMLElement, fields: FormField[]) {
  const errors: Errors = {}
  let first: HTMLElement | null = null
  const controls = container.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea")
  for (const control of controls) {
    if (!control.name || control.type === "hidden" || control.validity.valid || errors[control.name]) continue
    const field = fields.find((f) => f.name === control.name)
    errors[control.name] = field?.errorMessage ?? control.validationMessage
    first ??= control
  }
  return { errors, first }
}

function Field({
  field,
  value,
  error,
  onChange,
}: {
  field: FormField
  value: FormValue
  error?: string
  onChange: (value: FormValue) => void
}) {
  const common = { label: field.label, name: field.name, required: field.required, error }
  switch (field.type) {
    case "textarea":
      return (
        <Textarea
          {...common}
          hint={field.hint}
          maxLength={field.maxLength}
          minLength={field.minLength}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          showCount={field.maxLength !== undefined}
          value={String(value)}
        />
      )
    case "select":
      return (
        <Select
          {...common}
          autoComplete={field.autoComplete}
          hint={field.hint}
          onChange={(event) => onChange(event.target.value)}
          options={field.options ?? []}
          placeholder={field.placeholder}
          value={String(value)}
        />
      )
    case "checkbox":
      return (
        <Checkbox
          {...common}
          checked={value === true}
          description={field.hint}
          onChange={(event) => onChange(event.target.checked)}
        />
      )
    case "toggle":
      return (
        <Toggle
          checked={value === true}
          description={field.hint}
          error={error}
          label={field.label}
          name={field.name}
          onCheckedChange={onChange}
        />
      )
    case "radio":
      return (
        <RadioGroup
          error={error}
          hint={field.hint}
          legend={field.label}
          name={field.name}
          onChange={onChange}
          options={field.options ?? []}
          required={field.required}
          value={String(value)}
        />
      )
    default:
      return (
        <Input
          {...common}
          autoComplete={field.autoComplete}
          hint={field.hint}
          maxLength={field.maxLength}
          minLength={field.minLength}
          onChange={(event) => onChange(event.target.value)}
          pattern={field.pattern}
          placeholder={field.placeholder}
          type={field.type}
          value={String(value)}
        />
      )
  }
}

function Fields({
  fields,
  values,
  errors,
  onChange,
}: {
  fields: FormField[]
  values: Record<string, FormValue>
  errors: Errors
  onChange: (name: string, value: FormValue) => void
}) {
  const visible = fields.filter((field) => matches(field.showIf, values))
  // Two half fields share a row from md; stacked below md they sit 16 apart instead of 24.
  const secondOfPair = new Set<number>()
  visible.forEach((field, index) => {
    if (index > 0 && field.width === "half" && visible[index - 1].width === "half" && !secondOfPair.has(index - 1)) secondOfPair.add(index)
  })
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-24 md:grid-cols-2">
      {visible.map((field, index) => (
        <div
          className={cx(
            field.width === "half" ? "md:col-span-1" : "md:col-span-2",
            secondOfPair.has(index) && "-mt-8 md:mt-0",
            // A field revealed by another field's answer is indented under it.
            field.showIf && "pl-24",
          )}
          key={field.name}
        >
          <Field error={errors[field.name]} field={field} onChange={(value) => onChange(field.name, value)} value={values[field.name]} />
        </div>
      ))}
    </div>
  )
}

function Intro({ title, description, headingLevel, headingId }: { title?: string; description?: string; headingLevel: "h2" | "h3"; headingId: string }) {
  if (!title) return null
  return (
    <div className="flex flex-col gap-8">
      <Heading as={headingLevel} id={headingId} size="h3">
        {title}
      </Heading>
      {description ? <p className="type-body-m text-text-secondary on-dark:text-inverse-text-hover">{description}</p> : null}
    </div>
  )
}

function ContactAside({ aside, headingLevel, headingId }: { aside: FormAside; headingLevel: "h2" | "h3"; headingId?: string }) {
  return (
    <div className="flex flex-col gap-16">
      <Heading as={headingLevel} id={headingId} size="h3">
        {aside.title}
      </Heading>
      {aside.description ? <p className="type-body-m text-text-secondary on-dark:text-inverse-text-hover">{aside.description}</p> : null}
      {aside.items?.length ? (
        <ul className="flex flex-col gap-16 md:gap-12">
          {aside.items.map((item) => (
            <li className="flex items-center gap-8 type-body-m" key={item.label}>
              <Icon className="shrink-0" name={item.icon} size={16} />
              {item.href ? (
                <a className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring" href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      ) : null}
      {aside.image ? <Media className="mt-8 aspect-5/2 md:aspect-video" image={aside.image} ratio="auto" /> : null}
    </div>
  )
}

function StepIndicator({ steps, current }: { steps: FormStep[]; current: number }) {
  return (
    <ol className="flex items-center gap-8">
      {steps.map((step, index) => (
        <Fragment key={step.id}>
          {index > 0 ? <li aria-hidden="true" className="h-px min-w-8 flex-1 bg-border-default" /> : null}
          <li aria-current={index === current ? "step" : undefined} className="shrink-0">
            <Badge tone={index <= current ? "primary" : "neutral"}>
              {index + 1} {step.title}
              {index < current ? <span className="sr-only"> (done)</span> : null}
            </Badge>
          </li>
        </Fragment>
      ))}
    </ol>
  )
}

export function Form({
  id,
  surface = "page",
  variation = "contact",
  title,
  description,
  headingLevel = "h2",
  fields = [],
  steps,
  submitLabel,
  nextLabel = "Continue",
  backLabel = "Back",
  aside,
  action,
  method = "post",
  onSubmit,
}: FormProps) {
  const headingId = useId()
  const stepHeadingId = useId()
  const wizard = variation === "wizard" && steps !== undefined && steps.length > 0
  const allFields = wizard ? steps.flatMap((step) => step.fields) : fields
  const [values, setValues] = useState<Record<string, FormValue>>(() =>
    Object.fromEntries(allFields.map((field) => [field.name, emptyValue(field)])),
  )
  const [errors, setErrors] = useState<Errors>({})
  const [step, setStep] = useState(0)
  const stepRef = useRef<HTMLDivElement>(null)
  const stepHeadingRef = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  // Moves focus to the new step's heading after Back or Continue, not on first render.
  useEffect(() => {
    if (moved.current) stepHeadingRef.current?.focus()
  }, [step])

  const change = (name: string, value: FormValue) => {
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest)
  }

  const currentFields = wizard ? steps[step].fields : fields
  const isLast = !wizard || step === steps.length - 1

  const checkStep = () => {
    const container = stepRef.current
    if (!container) return true
    const result = validate(container, currentFields)
    setErrors(result.errors)
    result.first?.focus()
    return !result.first
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    if (!isLast) {
      event.preventDefault()
      if (checkStep()) {
        moved.current = true
        setStep((s) => s + 1)
      }
      return
    }
    if (!checkStep()) {
      event.preventDefault()
      return
    }
    onSubmit?.(event, values)
  }

  // Values of the wizard's other steps travel as hidden inputs, so the native submit sends every step.
  const carried = wizard
    ? steps
        .filter((_, index) => index !== step)
        .flatMap((s) => s.fields)
        .filter((field) => matches(field.showIf, values) && values[field.name] !== "" && values[field.name] !== false)
    : []

  const formLabel = variation === "sidebar" ? (aside?.title ?? title) : title

  const form = (
    <form
      action={action}
      aria-labelledby={formLabel ? headingId : undefined}
      className="flex flex-col gap-24"
      method={method}
      noValidate
      onSubmit={submit}
    >
      {wizard ? <StepIndicator current={step} steps={steps} /> : null}
      {variation !== "sidebar" ? <Intro description={description} headingId={headingId} headingLevel={headingLevel} title={title} /> : null}
      <div className="flex flex-col gap-24" ref={stepRef}>
        {wizard ? (
          // The step's name for screen readers; focus lands here when the step changes.
          <h3 className="sr-only" id={stepHeadingId} ref={stepHeadingRef} tabIndex={-1}>
            Step {step + 1} of {steps.length}: {steps[step].title}
          </h3>
        ) : null}
        <Fields errors={errors} fields={currentFields} onChange={change} values={values} />
      </div>
      {carried.map((field) => (
        <input key={field.name} name={field.name} type="hidden" value={values[field.name] === true ? "on" : String(values[field.name])} />
      ))}
      {wizard ? (
        <div className="flex items-center justify-between gap-12">
          {step > 0 ? (
            <Button
              onClick={() => {
                moved.current = true
                setErrors({})
                setStep((s) => s - 1)
              }}
              size="large"
              variant="ghost"
            >
              {backLabel}
            </Button>
          ) : (
            <span />
          )}
          <Button size="large" type="submit">
            {isLast ? submitLabel : nextLabel}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row">
          <Button size="large" type="submit">
            {submitLabel}
          </Button>
        </div>
      )}
    </form>
  )

  if (variation === "contact-page" || variation === "sidebar") {
    const sidebar = variation === "sidebar"
    return (
      <Section aria-labelledby={headingId} id={id} surface={surface}>
        <Reveal>
          <div className="grid grid-cols-1 gap-32 md:grid-cols-12 md:gap-layout-gutter">
            <div className={sidebar ? "md:col-span-5" : "md:col-span-7"}>
              {sidebar ? (aside ? <ContactAside aside={aside} headingId={headingId} headingLevel={headingLevel} /> : null) : form}
            </div>
            <div className={sidebar ? "md:col-span-6 md:col-start-7" : "md:col-span-4 md:col-start-9"}>
              {sidebar ? (
                <div className="rounded-xl border border-border-default bg-surface p-16 text-text-primary md:p-24" data-tone="light">
                  {form}
                </div>
              ) : aside ? (
                <ContactAside aside={aside} headingLevel="h3" />
              ) : null}
            </div>
          </div>
        </Reveal>
      </Section>
    )
  }

  return (
    <Section aria-labelledby={title ? headingId : undefined} id={id} surface={surface}>
      <Reveal>
        <div className={cx(variation !== "full-width" && "mx-auto max-w-xl")}>{form}</div>
      </Reveal>
    </Section>
  )
}
