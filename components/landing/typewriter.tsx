"use client"

import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"
import { useStill } from "./use-still"

const CHAR_MS = 9
const PAUSE_MS: Record<string, number> = { ".": 150, ":": 110, ",": 45 }
const PARAGRAPH_MS = 320

/** Delay before the next character, given the one just typed. */
function delayAfter(prev: string | undefined) {
  return (prev ? PAUSE_MS[prev] : undefined) ?? CHAR_MS
}

type Segment = { text: string; className?: string }

/** Splits a paragraph into plain runs and marked words (e.g. product names). */
function segment(text: string, marks: Record<string, string>): Segment[] {
  const words = Object.keys(marks)
  if (!words.length) return [{ text }]
  const re = new RegExp(`\\b(${words.join("|")})\\b`, "g")
  const out: Segment[] = []
  let last = 0
  for (const match of text.matchAll(re)) {
    const at = match.index ?? 0
    if (at > last) out.push({ text: text.slice(last, at) })
    out.push({ text: match[0], className: marks[match[0]] })
    last = at + match[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}

/** The first `n` characters of a segmented paragraph, keeping marks on partly typed words. */
function render(segments: Segment[], n = Infinity): ReactNode {
  let left = n
  const nodes: ReactNode[] = []
  for (const [i, s] of segments.entries()) {
    if (left <= 0) break
    const text = s.text.slice(0, left)
    left -= text.length
    nodes.push(
      s.className ? (
        <span key={i} className={s.className}>
          {text}
        </span>
      ) : (
        <Fragment key={i}>{text}</Fragment>
      )
    )
  }
  return nodes
}

/**
 * Types paragraphs out once, letter by letter, with short pauses at punctuation and between
 * paragraphs. A hidden copy of the full text reserves the final height so nothing below moves,
 * and screen readers get the full text immediately.
 */
export function Typewriter({
  paragraphs,
  startDelay = 0,
  marks = {},
  paragraphClassName,
  className,
}: {
  paragraphs: string[]
  startDelay?: number
  /** Words to style wherever they appear, e.g. `{ Redhorse: "text-foreground" }`. */
  marks?: Record<string, string>
  /** Per-paragraph classes, e.g. to quiet everything after the first. */
  paragraphClassName?: (index: number) => string | undefined
  className?: string
}) {
  const reduce = useStill()
  const [para, setPara] = useState(0)
  const [chars, setChars] = useState(0)
  const [started, setStarted] = useState(false)

  const segmented = useMemo(
    () => paragraphs.map((p) => segment(p, marks)),
    [paragraphs, marks]
  )

  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setStarted(true), startDelay * 1000)
    return () => clearTimeout(t)
  }, [reduce, startDelay])

  useEffect(() => {
    if (reduce || !started || para >= paragraphs.length) return
    const text = paragraphs[para]
    const t =
      chars < text.length
        ? setTimeout(() => setChars((n) => n + 1), delayAfter(text[chars - 1]))
        : setTimeout(() => {
            setPara((p) => p + 1)
            setChars(0)
          }, PARAGRAPH_MS)
    return () => clearTimeout(t)
  }, [reduce, started, para, chars, paragraphs])

  const done = reduce || para >= paragraphs.length
  const caretAt = done ? paragraphs.length - 1 : para

  return (
    <div className={cn("relative", className)}>
      <div className="sr-only">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div aria-hidden="true" className="invisible space-y-[0.7em]">
        {paragraphs.map((p, i) => (
          <p key={p} className={paragraphClassName?.(i)}>
            {render(segmented[i])}
            <Caret />
          </p>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 space-y-[0.7em]">
        {paragraphs.map((p, i) => {
          if (!done && i > para) return null
          const n = done || i < para ? Infinity : chars
          return (
            <p key={p} className={paragraphClassName?.(i)}>
              {render(segmented[i], n)}
              {i === caretAt && <Caret blink={done || !started} />}
            </p>
          )
        })}
      </div>
    </div>
  )
}

/** Solid block caret; blinks while idle, stays solid while typing. */
function Caret({ blink = false }: { blink?: boolean }) {
  return (
    <span
      data-loop
      className={cn(
        "ml-[0.08em] inline-block h-[1em] w-[0.55ch] translate-y-[0.12em] bg-brand",
        blink && "animate-[caret-block_1.05s_steps(1)_infinite]"
      )}
    />
  )
}
