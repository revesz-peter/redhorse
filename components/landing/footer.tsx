import { ThemeSwitch } from "@/components/theme"
import { AccessButton } from "./access"
import { container } from "./glass"

const product = [
  { href: "#redhorse", label: "Agents" },
  { href: "#teams", label: "Teams" },
  { href: "#ios", label: "iPhone" },
  { href: "#runtime", label: "Security runtime" },
  { href: "#wrath", label: "Wrath" },
  { href: "#servers", label: "Deployment" },
]

const link =
  "rounded-sm text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"

/** Tinted footer: link columns, theme switch, then the oversized pixel wordmark fading out. */
export function Footer() {
  return (
    <footer className="overflow-hidden bg-card">
      <div className={container}>
        <div className="grid gap-10 pt-12 pb-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-pixel text-[21px] leading-none text-red">
              redhorse
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Secure orchestration for AI coding agents.
            </p>
          </div>

          <nav aria-labelledby="footer-product">
            <h2 id="footer-product" className="text-sm text-muted-foreground">
              Product
            </h2>
            <ul className="mt-3 grid gap-2">
              {product.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm text-muted-foreground">Get started</h2>
            <ul className="mt-3 grid justify-items-start gap-2">
              <li>
                <AccessButton
                  variant="link"
                  className={`h-auto p-0 hover:no-underline ${link}`}
                >
                  Join the waitlist
                </AccessButton>
              </li>
              <li>
                <AccessButton
                  variant="link"
                  intent="server"
                  className={`h-auto p-0 hover:no-underline ${link}`}
                >
                  Reserve a server
                </AccessButton>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm text-muted-foreground">Appearance</h2>
            <ThemeSwitch className="mt-3" />
          </div>
        </div>

        <p className="border-t border-foreground/10 py-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Redhorse
        </p>
      </div>

      {/* Closing wordmark: static, faint, decorative */}
      <p
        aria-hidden="true"
        className="-mb-[3vw] px-4 text-center font-pixel leading-[0.9] whitespace-nowrap text-transparent select-none"
        style={{
          fontSize: "19vw",
          backgroundImage:
            "linear-gradient(180deg, color-mix(in oklab, var(--red) 70%, transparent), color-mix(in oklab, var(--red) 4%, transparent))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        redhorse
      </p>
    </footer>
  )
}
