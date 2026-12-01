import {
  CheckIcon,
  GitMergeIcon,
  GitPullRequestIcon,
  ShieldAlertIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Illustrative iPhone screen built in HTML: a running thread with a follow-up, an approval and a PR ready to merge.
 * Monochrome with red for attention. Decorative; surrounding copy carries the meaning.
 */
export function Phone({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("mx-auto w-[14rem] select-none", className)}
    >
      {/* Fixed device size so the mock can never grow with text reflow; content is clipped to the screen */}
      <div className="h-[29.5rem] rounded-[2.6rem] bg-[#1c1b16] p-[7px] ring-1 ring-foreground/15">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-panel px-3.5 pt-3 pb-4">
          <div className="flex items-center justify-between px-2 font-mono text-[9px] text-foreground/70">
            <span>9:41</span>
            <span className="h-[18px] w-[72px] rounded-full bg-black" />
            <span>5G</span>
          </div>

          <div className="mt-3 flex items-center justify-between px-1">
            <p className="font-mono text-[11px] text-foreground/60">
              your-team/app
            </p>
            <span className="flex items-center gap-1 rounded-full bg-foreground/8 px-1.5 py-0.5 font-mono text-[8.5px] text-foreground/75">
              <span className="size-1 rounded-full bg-brand" /> 6 running
            </span>
          </div>
          <p className="mt-1 px-1 text-[13px] leading-snug font-medium text-foreground">
            Add profile photo uploads
          </p>

          <div className="mt-3 space-y-2">
            <div className="rounded-xl bg-foreground/6 p-2.5 text-[10px] leading-snug text-foreground/75">
              <span className="font-mono text-[8.5px] text-foreground/55">
                agent-4 · 7 files changed
              </span>
              <p className="mt-0.5">
                Uploads work on desktop. Testing on a slow phone connection now.
              </p>
            </div>
            <div className="ml-6 rounded-xl bg-foreground/10 p-2.5 text-[10px] leading-snug text-foreground">
              Cap photos at 5 MB.
            </div>
            <p className="pr-1 text-right font-mono text-[8px] text-foreground/55">
              picked up · no restart
            </p>

            <div className="rounded-xl bg-foreground/4 p-2.5 ring-1 ring-foreground/15">
              <p className="flex items-center gap-1.5 text-[10px] font-medium text-brand">
                <ShieldAlertIcon className="size-3" /> Approval needed
              </p>
              <p className="mt-1 font-mono text-[9px] text-foreground/75">
                agent-6 → storage:public avatars
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px] font-medium">
                <span className="rounded-lg bg-foreground/8 py-1.5 text-center text-foreground/80">
                  Deny
                </span>
                <span className="rounded-lg bg-brand py-1.5 text-center text-primary-foreground">
                  Approve
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-foreground/6 p-2.5">
              <p className="flex items-center gap-1.5 text-[10px] font-medium">
                <GitPullRequestIcon className="size-3 text-foreground/70" />{" "}
                #421 ready to merge
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[8.5px] text-foreground/60">
                <CheckIcon className="size-2.5 text-success" /> checks · 3
                screenshots · logs
              </p>
              <span className="mt-2 flex items-center justify-center gap-1 rounded-lg bg-success py-1.5 text-[10px] font-medium text-white">
                <GitMergeIcon className="size-3" /> Squash and merge
              </span>
            </div>
          </div>

          <div className="mx-auto mt-auto h-1 w-24 shrink-0 rounded-full bg-foreground/80" />
        </div>
      </div>
    </div>
  )
}
