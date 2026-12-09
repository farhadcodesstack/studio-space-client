
import Link from "next/link";
import {
  Aperture,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
];

const categories = [
  "Photo Studios",
  "Film Stages",
  "Podcast Lounges",
  "Music Suites",
  "Art Workshops",
];

export default function Footer() {
  return (
    <footer
      id="about"
      className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="mb-5 flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white">
              <Aperture size={23} />
            </span>

            <span className="text-xl font-extrabold">
              Studio<span className="text-orange-600">Space</span>
            </span>
          </Link>

          <p className="max-w-xs text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            Discover inspiring creative spaces and bring your next
            big idea to life.
          </p>

          <div className="mt-5 flex gap-4">
            <a href="https://instagram.com/" aria-label="Instagram">
              <Instagram size={19} />
            </a>
            <a href="https://facebook.com/" aria-label="Facebook">
              <Facebook size={19} />
            </a>
            <a href="https://youtube.com/" aria-label="YouTube">
              <Youtube size={19} />
            </a>
            <a href="https://x.com/" aria-label="X" className="font-bold">
              𝕏
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Quick Links</h3>

          <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-orange-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Popular Categories</h3>

          <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/studios?category=${encodeURIComponent(category)}`}
                  className="hover:text-orange-600"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Stay Inspired</h3>

          <p className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
            Get creative space updates and inspiration.
          </p>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="flex gap-2"
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-3 text-sm outline-none dark:border-neutral-700 dark:bg-neutral-950"
            />

            <button
              type="submit"
              className="rounded-lg bg-orange-600 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-700"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-neutral-200 px-4 py-5 text-center text-sm text-neutral-500 dark:border-neutral-800">
        © {new Date().getFullYear()} StudioSpace. All rights reserved.
      </div>
    </footer>
  );
}
