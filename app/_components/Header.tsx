import { ChevronDown, CircleUserRound, Search, User } from "lucide-react";

export default function Header() {
    return (
        <header className="relative w-full px-4 mx-auto z-50 pt-2 lg:px-12">
            <div className="flex justify-between px-8 py-2 gap-6 text-[11px] font-semibold text-zinc-500 tracking-wide">
                <div className="flex justify-start px-8 py-2 gap-6">
                    <a href="#" className="hover:text-zinc-800 transition-colors">Resources & Support</a>
                    <a href="#" className="hover:text-zinc-800 transition-colors">Careers</a>
                    <a href="#" className="hover:text-zinc-800 transition-colors">Investors</a>
                </div>
                <div className="flex justify-start px-8 py-2 gap-6">
                    <Search />
                    <CircleUserRound />
                </div>
            </div>

            <div className="bg-white rounded-full border border-[#43C056] px-6 py-2 flex items-center justify-between shadow-sm">
                {/* Logo */}
                <div className="flex items-center gap-2 pl-2">
                    <img src="/logo.png" alt="Logo" className="w-40" />
                </div>

                {/* Nav Links */}
                <nav className="hidden md:flex items-center gap-8 text-[13px] font-bold text-zinc-800">
                    <a href="#" className="flex items-center gap-1 hover:text-[#43C056] transition-colors">
                        Healthcare Professionals <ChevronDown className="w-3.5 h-3.5 text-zinc-400 font-bold" strokeWidth={3} />
                    </a>
                    <a href="#" className="flex items-center gap-1 hover:text-[#43C056] transition-colors">
                        Patients & Caregivers <ChevronDown className="w-3.5 h-3.5 text-zinc-400 font-bold" strokeWidth={3} />
                    </a>
                    <a href="#" className="flex items-center gap-1 hover:text-[#43C056] transition-colors">
                        Our Company <ChevronDown className="w-3.5 h-3.5 text-zinc-400 font-bold" strokeWidth={3} />
                    </a>
                    <a href="#" className="hover:text-[#43C056] transition-colors">News</a>
                </nav>

                {/* CTA */}
                <button className="bg-[#43C056] hover:bg-[#38A849] text-white px-7 py-2 rounded-full text-[13px] font-semibold transition-colors">
                    Contact Us
                </button>
            </div>
        </header>
    );
}
