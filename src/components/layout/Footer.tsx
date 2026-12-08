import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="text-base font-bold text-zinc-950">Ignitia 2026</p>
            <p className="mt-2 text-sm text-zinc-600">
              Annual Techno-Cultural College Fest. Built for seamless registration, digital passes, and live check-in.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li><Link href="/events" className="hover:text-zinc-950">Events</Link></li>
              <li><Link href="/clubs" className="hover:text-zinc-950">Clubs & Committees</Link></li>
              <li><Link href="/schedule" className="hover:text-zinc-950">Schedule</Link></li>
              <li><Link href="/sponsors" className="hover:text-zinc-950">Sponsors</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Participants</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li><Link href="/tickets/recover" className="hover:text-zinc-950">Recover Ticket</Link></li>
              <li><Link href="/about" className="hover:text-zinc-950">About the Fest</Link></li>
              <li><Link href="/contact" className="hover:text-zinc-950">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Staff Portals</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li><Link href="/admin" className="hover:text-zinc-950">Admin Dashboard</Link></li>
              <li><Link href="/scanner" className="hover:text-zinc-950">Volunteer Scanner</Link></li>
              <li><Link href="/staff/login" className="hover:text-zinc-950">Staff Sign In</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-zinc-100 pt-6 text-xs text-zinc-500">
          © {new Date().getFullYear()} Ignitia Fest Committee. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
