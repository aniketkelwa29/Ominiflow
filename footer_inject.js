const fs = require('fs');
const filepath = '/Users/aniketkelwa/Desktop/omini flow/index.html';
let html = fs.readFileSync(filepath, 'utf8');

const sStart = html.indexOf('<!-- Essential Footer -->');
const sEnd = html.indexOf('<!-- STICKY MOBILE CTA FOOTER', sStart);

if (sStart !== -1 && sEnd !== -1) {
    const newContent = `
    <!-- New CTA Section -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
        <div class="relative bg-[#150826] border border-brand-magenta/20 p-10 md:p-16 rounded-[2.5rem] text-center overflow-hidden shadow-[0_0_80px_rgba(217,70,239,0.15)] group" data-aos="zoom-in">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.3)_0%,transparent_50%)] opacity-50 pointer-events-none"></div>
            <h2 class="text-4xl md:text-6xl font-black font-heading mb-6 text-white relative z-10">
                Get Started with <span class="text-brand-magenta">Ominiflow</span> Today
            </h2>
            <p class="text-gray-400 text-lg max-w-3xl mx-auto mb-10 relative z-10 font-light">
                Engage & re-engage prospects, drive sales, deliver higher CSAT, and support at scale with the world's most powerful WhatsApp API platform.
            </p>
            <div class="flex flex-col sm:flex-row justify-center items-center gap-6 relative z-10">
                <a href="#" class="btn-modern px-10 py-5 bg-brand-magenta text-white font-bold rounded-full w-full sm:w-auto text-lg shadow-[0_10px_30px_rgba(217,38,204,0.4)] hover:-translate-y-1 transition-transform">
                    Try Ominiflow for Free
                </a>
                <a href="#" class="px-10 py-5 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 font-bold rounded-full w-full sm:w-auto text-lg hover:bg-[#25D366] hover:text-black transition-all flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(37,211,102,0.1)] hover:shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:-translate-y-1">
                    <i class="ph-bold ph-whatsapp-logo text-xl"></i> Try WhatsApp API
                </a>
            </div>
        </div>
    </section>

    <!-- New Contact Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div data-aos="fade-right">
                <h2 class="text-4xl md:text-6xl font-black font-heading mb-6 text-white text-left tracking-tight">
                    Get In <span class="text-brand-magenta">Touch</span>
                </h2>
                <p class="text-gray-400 text-lg mb-12 font-light max-w-md">Ready to transform your customer engagement? Let's discuss your requirements and how we can elevate your automation.</p>
                
                <div class="space-y-8">
                    <div class="flex items-center gap-6 group cursor-pointer">
                        <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-magenta/20 group-hover:border-brand-magenta/50 transition-all duration-300 group-hover:-translate-y-1">
                            <i class="ph-bold ph-envelope-simple text-2xl text-brand-magenta"></i>
                        </div>
                        <div>
                            <p class="text-gray-500 text-xs uppercase tracking-wider font-bold mb-1">Email Us</p>
                            <p class="text-white font-medium text-lg group-hover:text-brand-magenta transition-colors">hello@ominiflow.com</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-6 group cursor-pointer">
                        <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#25D366]/20 group-hover:border-[#25D366]/50 transition-all duration-300 group-hover:-translate-y-1">
                            <i class="ph-bold ph-whatsapp-logo text-2xl text-[#25D366]"></i>
                        </div>
                        <div>
                            <p class="text-gray-500 text-xs uppercase tracking-wider font-bold mb-1">Call / WhatsApp</p>
                            <p class="text-white font-medium text-lg group-hover:text-[#25D366] transition-colors">+919243747854</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-6 group cursor-pointer">
                        <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-500/20 group-hover:border-blue-500/50 transition-all duration-300 group-hover:-translate-y-1">
                            <i class="ph-bold ph-map-pin line text-2xl text-blue-400"></i>
                        </div>
                        <div>
                            <p class="text-gray-500 text-xs uppercase tracking-wider font-bold mb-1">Our Office</p>
                            <p class="text-gray-300 font-medium">393, Sant Nagar, Scheme No 114,<br/>Indore, MP 452010</p>
                        </div>
                    </div>
                </div>
            </div>

            <div data-aos="fade-left" class="bg-[#0b011d] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
                <form class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-2">
                            <label class="text-[11px] font-black text-gray-500 uppercase tracking-widest pl-1">Full Name</label>
                            <input type="text" class="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white focus:ring-1 focus:ring-brand-magenta focus:bg-white/10 outline-none transition-all placeholder:text-gray-700" placeholder="John Doe">
                        </div>
                        <div class="space-y-2">
                            <label class="text-[11px] font-black text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
                            <input type="email" class="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white focus:ring-1 focus:ring-brand-magenta focus:bg-white/10 outline-none transition-all placeholder:text-gray-700" placeholder="john@example.com">
                        </div>
                    </div>
                    <div class="space-y-2">
                        <label class="text-[11px] font-black text-gray-500 uppercase tracking-widest pl-1">Message</label>
                        <textarea rows="4" class="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white focus:ring-1 focus:ring-brand-magenta focus:bg-white/10 outline-none transition-all placeholder:text-gray-700 resize-none" placeholder="Tell us about your requirements..."></textarea>
                    </div>
                    <button class="w-full py-5 mt-2 bg-brand-magenta hover:bg-[#c936df] text-white font-bold text-lg rounded-2xl shadow-[0_0_20px_rgba(217,70,239,0.3)] transition-all hover:shadow-[0_0_40px_rgba(217,70,239,0.5)] transform hover:-translate-y-1">Send Message</button>
                </form>
            </div>
        </div>
    </section>

    <!-- Massive Footer Redesign -->
    <footer class="bg-[#050505] border-t border-white/5 pt-24 pb-32 md:pb-8 relative overflow-hidden">
        <!-- Accent Glow Bottom Left -->
        <div class="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-brand-magenta/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <!-- Top Section of Footer: Logo & Newsletter Box -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 mb-24">
                <!-- Left Info & Socials -->
                <div class="lg:col-span-5 space-y-8">
                    <img src="https://ominiflow.com/assets/images/common/logo.png" class="h-10 object-contain">
                    <p class="text-gray-400 text-[15px] leading-relaxed max-w-sm font-light">
                        Empowering businesses to lead the conversational revolution with official WhatsApp Cloud API automation, AI chatbots, and unified customer engagement.
                    </p>
                    <div class="flex items-center gap-3">
                        <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-magenta/80 transition-all shadow-lg"><i class="ph-fill ph-linkedin-logo text-xl"></i></a>
                        <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-magenta/80 transition-all shadow-lg"><i class="ph-fill ph-twitter-logo text-xl"></i></a>
                        <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-magenta/80 transition-all shadow-lg"><i class="ph-fill ph-instagram-logo text-xl"></i></a>
                        <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-magenta/80 transition-all shadow-lg"><i class="ph-fill ph-youtube-logo text-xl"></i></a>
                        <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-black hover:bg-[#25D366] transition-all shadow-lg"><i class="ph-fill ph-whatsapp-logo text-xl"></i></a>
                    </div>
                </div>

                <!-- Right Newsletter Box -->
                <div class="lg:col-span-7 mt-8 lg:mt-0">
                    <div class="bg-white/5 border border-white/5 rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                        <h3 class="text-2xl md:text-3xl font-black font-heading text-white italic tracking-tight mb-4">
                            Join the Conversational Revolution
                        </h3>
                        <p class="text-gray-400 text-[15px] mb-8 font-light leading-relaxed">
                            Subscribe to our newsletter for the latest in WhatsApp automation, industry insights, and early access to features.
                        </p>
                        <form class="flex flex-col sm:flex-row gap-3">
                            <input type="email" placeholder="Enter your business email" class="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:ring-1 focus:ring-brand-magenta outline-none placeholder:text-gray-600 transition-all text-sm font-medium">
                            <button type="submit" class="px-8 py-4 bg-brand-magenta hover:bg-[#c936df] text-white font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(217,70,239,0.3)] hover:-translate-y-1">Subscribe Now</button>
                        </form>
                    </div>
                </div>
            </div>

            <!-- Links Grid -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-20 border-t border-white/5 pt-20">
                <!-- Col 1 -->
                <div class="space-y-6">
                    <h4 class="text-white font-bold text-xs uppercase tracking-[0.2em]">Product</h4>
                    <ul class="space-y-4">
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Features</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Pricing</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Integrations</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">QR Generator</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Chat Button Tool</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Multiple WA Numbers</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Click-to-WhatsApp Ads</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">WhatsApp Blue Tick</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">WhatsApp Forms</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">WhatsApp Payments</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">WA Redirect Utility</a></li>
                    </ul>
                </div>
                <!-- Col 2 -->
                <div class="space-y-6">
                    <h4 class="text-white font-bold text-xs uppercase tracking-[0.2em]">Solutions</h4>
                    <ul class="space-y-4">
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Services</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">OminiFlow for Marketing</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">OminiFlow for Support</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">OminiFlow for Sales</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Industries</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Contact</a></li>
                    </ul>
                </div>
                <!-- Col 3 -->
                <div class="space-y-6">
                    <h4 class="text-white font-bold text-xs uppercase tracking-[0.2em]">Company</h4>
                    <ul class="space-y-4">
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">About Us</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Blog Hub</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Contact Us</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Careers</a></li>
                    </ul>
                </div>
                <!-- Col 4 -->
                <div class="space-y-6">
                    <h4 class="text-white font-bold text-xs uppercase tracking-[0.2em]">Legal Suite</h4>
                    <ul class="space-y-4">
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Terms of Service</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Privacy Policy</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Refund Policy</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Cookie Policy</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Security Policy</a></li>
                        <li><a href="#" class="text-gray-500 hover:text-white text-sm transition-colors border-b border-transparent hover:border-brand-magenta pb-1">Acceptable Use</a></li>
                    </ul>
                </div>
            </div>

            <!-- Bottom Copyright Bar -->
            <div class="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div class="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                    <p class="text-gray-600 text-xs font-semibold tracking-wide">© 2026 Ominiflow. All rights reserved.</p>
                    <div class="flex gap-4 md:gap-6 text-xs text-gray-500 font-semibold tracking-wide">
                        <a href="#" class="hover:text-white transition-colors">Privacy</a>
                        <a href="#" class="hover:text-white transition-colors">Terms</a>
                        <a href="#" class="hover:text-white transition-colors">Sitemap</a>
                    </div>
                </div>
                <div class="flex items-center gap-4 opacity-80 hover:opacity-100 transition-opacity cursor-default">
                    <span class="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em]">Official WhatsApp Cloud API Partner</span>
                    <span class="w-12 h-[1px] bg-white/5"></span>
                    <span class="text-[9px] text-brand-magenta font-black tracking-widest uppercase shadow-brand-magenta">Secure Platform</span>
                </div>
            </div>
        </div>
    </footer>
    `;

    html = html.substring(0, sStart) + newContent + '\n' + html.substring(sEnd);
    fs.writeFileSync(filepath, html);
    console.log('Appended fully redesigned footer, cta, and contact bounds natively.');
} else {
    console.log('ERROR: Could not find strict boundaries!', sStart, sEnd);
}
