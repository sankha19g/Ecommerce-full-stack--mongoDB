import { ShieldCheck, RotateCcw, Smartphone } from "lucide-react";

const linkClass = "cursor-pointer hover:text-slate-950 transition-colors";

const Footer = () => {
    return (
        <footer className="w-full bg-[#fafbfc] border-t border-slate-200 text-slate-600 mt-12 pb-20 md:pb-12">
            <div className="max-w-screen-xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {/* Column 1: Online Shopping & Useful Links */}
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                            Online Shopping
                        </h3>
                        <ul className="space-y-1.5 text-sm">
                            <li className={linkClass}>Men</li>
                            <li className={linkClass}>Women</li>
                            <li className={linkClass}>Kids</li>
                            <li className={linkClass}>Home &amp; Living</li>
                            <li className={linkClass}>Beauty</li>
                            <li className={linkClass}>Gift Cards</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                            Useful Links
                        </h3>
                        <ul className="space-y-1.5 text-sm">
                            <li className={linkClass}>Blog</li>
                            <li className={linkClass}>Careers</li>
                            <li className={linkClass}>Site Map</li>
                            <li className={linkClass}>Corporate Information</li>
                        </ul>
                    </div>
                </div>

                {/* Column 2: Customer Policies */}
                <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                        Customer Policies
                    </h3>
                    <ul className="space-y-1.5 text-sm">
                        <li className={linkClass}>Contact Us</li>
                        <li className={linkClass}>FAQ</li>
                        <li className={linkClass}>T&amp;C</li>
                        <li className={linkClass}>Terms Of Use</li>
                        <li className={linkClass}>Track Orders</li>
                        <li className={linkClass}>Shipping</li>
                        <li className={linkClass}>Cancellation</li>
                        <li className={linkClass}>Privacy Policy</li>
                        <li className={linkClass}>Grievance Redressal</li>
                        <li className={linkClass}>Quality Assurance</li>
                    </ul>
                </div>

                {/* Column 3: App & Social */}
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                            Experience Shopping Zone App
                        </h3>
                        <div className="flex flex-wrap gap-2.5">
                            <div className="cursor-pointer flex items-center gap-2 bg-black text-white px-3.5 py-2 rounded-md text-xs">
                                <Smartphone size={16} />
                                <div>
                                    <p className="text-[9px] leading-none opacity-80">GET IT ON</p>
                                    <p className="font-bold leading-tight">Google Play</p>
                                </div>
                            </div>
                            <div className="cursor-pointer flex items-center gap-2 bg-black text-white px-3.5 py-2 rounded-md text-xs">
                                <Smartphone size={16} />
                                <div>
                                    <p className="text-[9px] leading-none opacity-80">Download on the</p>
                                    <p className="font-bold leading-tight">App Store</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                            Keep In Touch
                        </h3>
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                            <span className="cursor-pointer hover:text-slate-900">FB</span>
                            <span className="cursor-pointer hover:text-slate-900">X</span>
                            <span className="cursor-pointer hover:text-slate-900">YT</span>
                            <span className="cursor-pointer hover:text-slate-900">IG</span>
                        </div>
                    </div>
                </div>

                {/* Column 4: Guarantees */}
                <div className="space-y-6">
                    <div className="flex items-start gap-3">
                        <div className="p-2 rounded-full border border-slate-300 text-slate-700 shrink-0">
                            <ShieldCheck size={22} strokeWidth={1.7} />
                        </div>
                        <p className="text-sm text-slate-700 leading-snug">
                            <strong className="text-slate-900">100% ORIGINAL</strong> guarantee for all products at Shopping Zone.
                        </p>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="p-2 rounded-full border border-slate-300 text-slate-700 shrink-0">
                            <RotateCcw size={22} strokeWidth={1.7} />
                        </div>
                        <p className="text-sm text-slate-700 leading-snug">
                            <strong className="text-slate-900">Return within 14 days</strong> of receiving your order.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
