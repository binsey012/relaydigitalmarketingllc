import Link from "next/link";
import Image from "next/image";

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="brand-gradient flex items-center gap-3 rounded-full px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.32)]"
      aria-label="Relay Digital Marketing LLC Home"
    >
      <Image src="/relay-logo.svg" alt="Relay Digital Marketing logo" width={42} height={42} priority />
      <div>
        <span className="block text-base font-bold leading-none text-white">Relay Digital Marketing</span>
        <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-[#fff1a6]">Grow Your Business With Us</span>
      </div>
    </Link>
  );
}
