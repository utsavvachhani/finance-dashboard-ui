"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, HelpCircle, ArrowRight, MessageSquare, 
  Book, PlayCircle, Star, LifeBuoy, Zap, 
  Sparkles, Coffee, Wallet, Activity, ExternalLink,
  ChevronDown, ChevronUp, Layers
} from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  { id: 1, q: "How do I add a new transaction?", a: "Navigate to the Dashboard or Transactions page and click the 'Add Transaction' button. You can select the category, amount, and date." },
  { id: 2, q: "Can I export my financial reports?", a: "Yes, once you are in the Analytics section, you can use the download icon to export your monthly or quarterly reports in PDF or CSV format." },
  { id: 3, q: "How does the AI prediction work?", a: "Our AI engine analyzes your spending patterns from the last 6 months using advanced machine learning models to forecast your future income and potential savings." },
  { id: 4, q: "What is the 50/30/20 budgeting rule?", a: "It's a common strategy where you allocate 50% of your income to needs, 30% to wants, and 20% to savings or debt repayment." },
  { id: 5, q: "How do I change my role from Admin?", a: "You can use the role switcher in the top navigation bar to toggle between Admin and Viewer modes instantly." },
];

export function HelpDocsView() {
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      {/* Header section with search */}
      <div className="text-center space-y-6 pt-4">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center relative overflow-hidden group">
             <div className="absolute inset-0 bg-primary/5 group-hover:scale-150 group-hover:opacity-100 opacity-0 transition-all duration-700 blur-2xl" />
             <HelpCircle className="w-10 h-10 text-primary relative z-10 shadow-glow-sm" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-text-primary uppercase tracking-tight">Support Center</h2>
            <p className="text-sm text-muted mt-2 leading-relaxed max-w-lg mx-auto">Find answers to your questions, explore documentation, or contact our team.</p>
          </div>
        </div>

        <div className="relative max-w-xl mx-auto group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-primary transition-colors" />
           <input 
             type="text" 
             placeholder="Search documentation, faqs, or help articles..."
             value={search}
             onChange={e => setSearch(e.target.value)}
             className="w-full pl-12 pr-4 py-4 bg-surface-2 border border-border rounded-2xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all shadow-card"
           />
        </div>
      </div>

      {/* Quick link categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Quick Start", icon: Zap, color: "text-amber-400", bg: "bg-amber-400/10" },
          { label: "Guides", icon: Book, color: "text-primary", bg: "bg-primary/10" },
          { label: "Video Tutorials", icon: PlayCircle, color: "text-emerald-400", bg: "bg-emerald-400/10" },
          { label: "Developer API", icon: Layers, color: "text-indigo-400", bg: "bg-indigo-400/10" },
        ].map((cat, i) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4, borderColor: "rgba(99,102,241,0.2)" }}
            className="glass-card rounded-2xl p-6 border border-border/50 transition-all cursor-pointer group"
          >
            <cat.icon className={cn("w-10 h-10 mb-4 transition-all group-hover:scale-110", cat.color, cat.bg, "p-2 rounded-xl border border-white/5")} />
            <h3 className="text-sm font-bold text-text-primary tracking-tight">{cat.label}</h3>
            <p className="text-xs text-muted mt-2 group-hover:text-text-secondary transition-colors leading-relaxed pr-2">
               Learn how to set up your account and manage funds.
            </p>
            <div className="flex items-center gap-2 mt-4 text-[10px] font-bold text-primary group-hover:underline uppercase tracking-widest">
               READ MORE <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main content: FAQ + Links */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-4">
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center gap-3 px-1 mb-4">
              <Star className="w-5 h-5 text-amber-400 shadow-glow-sm" />
              <h3 className="font-bold text-text-primary text-lg tracking-tight uppercase tracking-widest">Frequently Asked Questions</h3>
           </div>

           <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="glass-card rounded-2xl overflow-hidden border border-border/50 transition-all hover:border-primary/20 shadow-sm shadow-card">
                   <button 
                     onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                     className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-surface-2 transition-all group"
                   >
                     <span className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">{faq.q}</span>
                     {openFaq === faq.id ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                   </button>
                   
                   <AnimatePresence>
                     {openFaq === faq.id && (
                       <motion.div
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: "auto", opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         className="px-6 pb-5 pt-1"
                       >
                         <p className="text-xs text-text-secondary leading-relaxed border-t border-border/40 pt-4 max-w-2xl">
                           {faq.a}
                         </p>
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
              ))}
           </div>
        </div>

        <div className="space-y-6">
           <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="glass-card rounded-2xl p-8 space-y-8 relative overflow-hidden bg-gradient-to-br from-primary/10 via-transparent to-transparent border border-primary/20 shadow-glow shadow-primary/5 shadow-card"
           >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] pointer-events-none" />
              
              <div className="space-y-4 relative z-10">
                 <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-glow-sm">
                   <MessageSquare className="w-6 h-6" />
                 </div>
                 <h4 className="text-lg font-bold text-text-primary tracking-tight uppercase tracking-widest leading-none">Still Need Help?</h4>
                 <p className="text-xs text-text-secondary leading-relaxed">
                   Our support team is available 24/7 to help you with any issues or queries you might have.
                 </p>
              </div>

              <div className="space-y-3 relative z-10">
                 <button className="w-full flex items-center justify-center gap-2 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow-glow-sm hover:shadow-glow transition-all">
                    Open Live Chat <Activity className="w-4 h-4" />
                 </button>
                 <button className="w-full flex items-center justify-center gap-2 py-3 bg-surface-2 hover:bg-surface-3 border border-border text-text-secondary hover:text-text-primary text-xs font-bold rounded-xl transition-all">
                    Email Support <Sparkles className="w-4 h-4" />
                 </button>
              </div>
           </motion.div>

           <div className="glass-card rounded-2xl p-6 lg:p-8 space-y-5">
              <div className="flex items-center gap-3">
                 <LifeBuoy className="w-5 h-5 text-emerald-400 group-hover:animate-spin transition-all" />
                 <h4 className="text-sm font-extrabold text-text-primary uppercase tracking-widest tracking-tight leading-none">Help Resources</h4>
              </div>
              
              <div className="space-y-2">
                 {[
                   { label: "Community Forum", icon: Coffee },
                   { label: "Product Roadmap", icon: Activity },
                   { label: "Status Page", icon: Wallet },
                 ].map((link, i) => (
                   <button key={i} className="w-full flex items-center justify-between p-3.5 bg-surface-2 hover:bg-surface-3 border border-border rounded-xl group transition-all">
                      <div className="flex items-center gap-3">
                         <link.icon className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                         <span className="text-xs font-medium text-text-secondary">{link.label}</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-all translate-x-3 group-hover:translate-x-0" />
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
