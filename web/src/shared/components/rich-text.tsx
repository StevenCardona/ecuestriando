import type { ReactNode } from "react"
import { cn } from "@/shared/lib/utils"

type RichTextProps = {
  children: string
  className?: string
  /** Wrapper element. Default span for inline; use p for a single paragraph. */
  as?: "span" | "p"
}

type Token =
  | { type: "text"; value: string }
  | { type: "underline"; value: string }
  | { type: "weight"; value: string }

/** Split `**underline**` first, then `*weight*` in remaining text. */
function tokenize(input: string): Token[] {
  const tokens: Token[] = []
  const underlineRe = /\*\*(.+?)\*\*/g
  let last = 0
  let match: RegExpExecArray | null

  const pushWeightSegments = (chunk: string) => {
    const weightRe = /\*(.+?)\*/g
    let wLast = 0
    let wMatch: RegExpExecArray | null
    while ((wMatch = weightRe.exec(chunk)) !== null) {
      if (wMatch.index > wLast) {
        tokens.push({ type: "text", value: chunk.slice(wLast, wMatch.index) })
      }
      tokens.push({ type: "weight", value: wMatch[1] })
      wLast = wMatch.index + wMatch[0].length
    }
    if (wLast < chunk.length) {
      tokens.push({ type: "text", value: chunk.slice(wLast) })
    }
  }

  while ((match = underlineRe.exec(input)) !== null) {
    if (match.index > last) {
      pushWeightSegments(input.slice(last, match.index))
    }
    tokens.push({ type: "underline", value: match[1] })
    last = match.index + match[0].length
  }
  if (last < input.length) {
    pushWeightSegments(input.slice(last))
  }

  return tokens
}

/**
 * Renders plain text with dual emphasis:
 * - `*phrase*` → font-semibold
 * - `**phrase**` → primary underline (use sparingly)
 */
export function RichText({
  children,
  className,
  as: Tag = "span",
}: RichTextProps) {
  const nodes: ReactNode[] = tokenize(children).map((token, index) => {
    if (token.type === "text") {
      return <span key={index}>{token.value}</span>
    }
    if (token.type === "weight") {
      return (
        <span key={index} className="font-semibold text-secondary">
          {token.value}
        </span>
      )
    }
    return (
      <span
        key={index}
        className="underline decoration-primary/70 decoration-2 underline-offset-[3px]"
      >
        {token.value}
      </span>
    )
  })

  return <Tag className={cn(className)}>{nodes}</Tag>
}
