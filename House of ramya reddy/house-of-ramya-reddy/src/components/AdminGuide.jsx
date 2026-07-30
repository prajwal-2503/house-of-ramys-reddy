import React, { useState } from 'react';
import { Sparkles, Plus, Trash2, Image, Code, CheckCircle2, FileText, ExternalLink, HelpCircle } from 'lucide-react';

export default function AdminGuide() {
  const [copied, setCopied] = useState(false);

  const sampleJsonCode = `{
  "id": "leh-3",
  "name": "New Designer Bridal Lehenga",
  "category": "lehengas",
  "price": 59999,
  "originalPrice": 69999,
  "image": "YOUR_IMAGE_URL_HERE",
  "description": "Hand-embroidered pure silk bridal lehenga with heavy zari work.",
  "badge": "New Arrival",
  "sizes": ["S", "M", "L", "XL"]
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleJsonCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 text-[#FDFBF7] space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-[#2B0A11] border border-[#D4AF37] px-4 py-1.5 rounded-full">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-xs uppercase tracking-widest text-[#F3E5AB] font-semibold">Store Management Guide</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-gold-gradient">
          How to Add & Delete Products
        </h1>
        <p className="text-sm sm:text-base text-[#FDFBF7]/80 max-w-2xl mx-auto font-light">
          House of Ramya Reddy website is designed to be extremely easy to manage. Whenever you have a new collection or items run out of stock, follow these simple steps.
        </p>
      </div>

      {/* Step 1: Where to store images online */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/40 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-[#AA820A] text-[#120306] flex items-center justify-center font-bold text-lg">
            1
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-[#F3E5AB]">Where to Store Your Item Images Online</h3>
            <p className="text-xs text-[#FDFBF7]/70">To display your dresses on the website, your images need an online web link (URL).</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#120306]/80 p-5 rounded-2xl border border-[#D4AF37]/30 space-y-3">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <Image className="w-4 h-4" />
              <span>Option A: Imgur.com (Easiest)</span>
            </div>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed">
              1. Go to <a href="https://imgur.com/upload" target="_blank" rel="noopener noreferrer" className="text-[#F3E5AB] underline">imgur.com/upload</a>.<br/>
              2. Upload your dress photo.<br/>
              3. Right-click the uploaded image and select <b>"Copy Image Link"</b> (ends in .jpg or .png).
            </p>
          </div>

          <div className="bg-[#120306]/80 p-5 rounded-2xl border border-[#D4AF37]/30 space-y-3">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Option B: Cloudinary (Professional)</span>
            </div>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed">
              Free cloud image hosting specifically built for e-commerce websites with fast loading and high resolution.
            </p>
          </div>

          <div className="bg-[#120306]/80 p-5 rounded-2xl border border-[#D4AF37]/30 space-y-3">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <FileText className="w-4 h-4" />
              <span>Option C: GitHub Public Repo</span>
            </div>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed">
              Upload photos directly into your project's <code className="text-[#F3E5AB]">public/images</code> folder when deploying via GitHub.
            </p>
          </div>
        </div>
      </div>

      {/* Step 2: Adding or Deleting items in products.json */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/40 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-[#AA820A] text-[#120306] flex items-center justify-center font-bold text-lg">
            2
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-[#F3E5AB]">Updating <code className="text-[#F3E5AB]">src/data/products.json</code></h3>
            <p className="text-xs text-[#FDFBF7]/70">All dresses are stored in a single file. Open it to add new items or delete old ones.</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#120306] p-4 rounded-2xl border border-[#D4AF37]/30 text-xs space-y-2">
            <p className="font-semibold text-[#D4AF37]">📋 To Add a New Item:</p>
            <p className="text-[#FDFBF7]/80">Copy the code block below, paste it inside the <code className="text-[#F3E5AB]">products</code> array in <code className="text-[#F3E5AB]">src/data/products.json</code>, and update your title, price, category (<code className="text-[#F3E5AB]">lehengas</code>, <code className="text-[#F3E5AB]">half-sarees</code>, or <code className="text-[#F3E5AB]">sarees</code>), and image link.</p>
          </div>

          {/* Code snippet */}
          <div className="relative bg-[#0d0204] p-4 rounded-xl border border-[#D4AF37]/40 font-mono text-xs overflow-x-auto text-[#F3E5AB]">
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37] text-[#D4AF37] px-3 py-1 rounded text-[10px] font-sans font-semibold transition-colors"
            >
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
            <pre>{sampleJsonCode}</pre>
          </div>

          <div className="bg-[#120306] p-4 rounded-2xl border border-[#D4AF37]/30 text-xs space-y-2">
            <p className="font-semibold text-[#D4AF37]">🗑️ To Delete an Old Item (When Stock Runs Out):</p>
            <p className="text-[#FDFBF7]/80">Simply open <code className="text-[#F3E5AB]">src/data/products.json</code> and delete the product's block <code className="text-[#F3E5AB]">{'{ ... }'}</code>. Save the file, and Vercel will automatically update your live website in seconds!</p>
          </div>
        </div>
      </div>

    </div>
  );
}
