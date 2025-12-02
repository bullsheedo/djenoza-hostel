"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-balboa py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-tight text-black">
                DJENOZA
              </span>
            </Link>
            <p className="mt-4 text-black/70 text-sm leading-relaxed">
              A boutique coastal hostel experience where comfort meets adventure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-black font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Rooms", "Blog"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                    className="text-black/70 hover:text-black text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-black font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-black/70 text-sm">
              <li>123 Coastal Road</li>
              <li>Beach Town, BT 12345</li>
              <li className="pt-2">
                <a href="tel:+1234567890" className="hover:text-black transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li>
                <a href="mailto:hello@djenoza.com" className="hover:text-black transition-colors">
                  hello@djenoza.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-black font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              {["Instagram", "Facebook", "Twitter"].map((social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center hover:bg-black hover:text-white text-black transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-black/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-black/70 text-sm">
              © {new Date().getFullYear()} Djenoza Hostel. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-black/70 hover:text-black text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-black/70 hover:text-black text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

