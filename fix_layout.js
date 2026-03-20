const fs = require('fs');
const filepath = '/Users/aniketkelwa/Desktop/omini flow/index.html';
let html = fs.readFileSync(filepath, 'utf8');

// 1. Extract and Move "Integrations Section"
const intStart = html.indexOf('<!-- Integrations Section (Infinite Marquee) -->');
let intEnd = html.indexOf('</section>', intStart) + 10;
let intHTML = html.substring(intStart, intEnd);

// Remove intHTML from original
html = html.substring(0, intStart) + html.substring(intEnd);

// Make Integrations Grayscale/Black and White
intHTML = intHTML.replace(/text-green-400/g, 'text-gray-300')
           .replace(/text-purple-400/g, 'text-gray-300')
           .replace(/text-blue-400/g, 'text-gray-300')
           .replace(/text-red-500/g, 'text-gray-300')
           .replace(/text-sky-400/g, 'text-gray-300')
           .replace(/text-orange-400/g, 'text-gray-300')
           .replace(/text-brand-magenta/g, 'text-gray-300')
           .replace(/text-pink-500/g, 'text-gray-300')
           
           .replace(/bg-green-500\/10/g, 'bg-white/5')
           .replace(/bg-purple-500\/10/g, 'bg-white/5')
           .replace(/bg-blue-500\/10/g, 'bg-white/5')
           .replace(/bg-red-500\/10/g, 'bg-white/5')
           .replace(/bg-sky-500\/10/g, 'bg-white/5')
           .replace(/bg-orange-500\/10/g, 'bg-white/5')
           .replace(/bg-brand-magenta\/10/g, 'bg-white/5')
           .replace(/bg-white\/10/g, 'bg-white/5')
           
           .replace(/group-hover\/pill:bg-green-500\/20/g, 'group-hover/pill:bg-white/10')
           .replace(/group-hover\/pill:bg-purple-500\/20/g, 'group-hover/pill:bg-white/10')
           .replace(/group-hover\/pill:bg-blue-500\/20/g, 'group-hover/pill:bg-white/10')
           .replace(/group-hover\/pill:bg-red-500\/20/g, 'group-hover/pill:bg-white/10')
           .replace(/group-hover\/pill:bg-sky-500\/20/g, 'group-hover/pill:bg-white/10')
           .replace(/group-hover\/pill:bg-orange-500\/20/g, 'group-hover/pill:bg-white/10')
           .replace(/group-hover\/pill:bg-brand-magenta\/20/g, 'group-hover/pill:bg-white/10')
           .replace(/group-hover\/pill:bg-white\/20/g, 'group-hover/pill:bg-white/10')
           
           // Neutralize drop shadows to white/gray glow inside intHTML
           .replace(/drop-shadow-\[0_0_10px_rgba\(\d+,\d+,\d+,0\.5\)\]/g, 'drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]');

// Insert it BEFORE Complete WhatsApp API
const targetStr = '<!-- Complete WhatsApp API & Automation Platform (Modern Bento Grid UI) -->';
const targetPos = html.indexOf(targetStr);

html = html.substring(0, targetPos) + intHTML + '\n\n    ' + html.substring(targetPos);

// 2. Rewrite Industries section
const indStartTag = '<!-- Industries Sector (Infinite Marquee styling) -->';
const indEndTag = '<!-- The Unique Glowing Offer Stack -->';
const indStart = html.indexOf(indStartTag);
const indEnd = html.indexOf(indEndTag);

const newIndustriesHTML = `<!-- Industries Sector (Static Grid) -->
    <section id="industries"
        class="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 text-center border-t border-white/5 relative bg-transparent">
        <h2 class="text-3xl md:text-5xl font-black font-heading mb-16" data-aos="fade-up">WhatsApp Automation Solutions Across<br /> Key Industries</h2>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 max-w-6xl mx-auto">
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/realestate.png" alt="Real Estate" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">Real Estate</span>
            </div>
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/ecommerce.png" alt="E-commerce" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">E-commerce</span>
            </div>
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/education.png" alt="Education" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">Education</span>
            </div>
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/restaurant.png" alt="Restaurant" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">Restaurant</span>
            </div>
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/health.png" alt="Healthcare" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">Healthcare</span>
            </div>
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/travel.png" alt="Travel" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">Travel</span>
            </div>
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/finance.png" alt="Finance" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">Finance</span>
            </div>
            
            <div class="flex flex-col items-center group">
                <div class="h-32 mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <img src="https://ominiflow.com/assets/images/Industries/beauty.png" alt="Beauty & Spa" class="h-full w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                </div>
                <span class="font-heading font-bold text-lg text-white tracking-wide">Beauty & Spa</span>
            </div>
            
        </div>
    </section>\n\n    `;

html = html.substring(0, indStart) + newIndustriesHTML + html.substring(indEnd);

fs.writeFileSync(filepath, html);
console.log('Modified HTML successfully.');
