"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Mail, Phone, Camera, Save, Bell, 
  ShieldCheck, Lock, Trash2, CheckCircle2, UserCircle2,
  X,
} from "lucide-react";
import { useRef } from "react";
import { useDashboardStore } from "@/store/dashboardStore";
import { cn } from "@/lib/utils";

export function SettingsView() {
  const { user, setUser } = useDashboardStore();
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image size should be less than 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
      // 🔥 Reset file input so same file can be re-selected after removal
      e.target.value = "";
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    // Simulate real save
    setTimeout(() => {
      let initials = "U";
      if (formData.name) {
         initials = formData.name.split(" ").map(n => n[0]).join("").toUpperCase();
      }
      setUser({
        ...formData,
        avatarInitials: initials || "U",
      });
      setIsSaving(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-10">
      {/* Profile Header section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px]" />
        
        {/* Avatar editing */}
        <div className="relative group">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-3xl font-bold shadow-card overflow-hidden">
            {formData.avatar ? (
              <img src={formData.avatar} className="w-full h-full object-cover" alt="User Avatar" />
            ) : user.avatarInitials}
          </div>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />

          <button 
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-primary border-4 border-surface flex items-center justify-center text-white shadow-glow-sm hover:bg-primary-hover hover:scale-110 transition-all cursor-pointer z-10"
          >
            <Camera className="w-4 h-4" />
          </button>

          {formData.avatar && (
            <button 
              onClick={() => setFormData({...formData, avatar: ""})}
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-danger border-2 border-surface flex items-center justify-center text-white hover:bg-red-600 transition-all cursor-pointer z-10"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-text-primary">
            {user.name || "Enter Your Name"}
          </h2>
          <p className="text-muted mt-1 font-medium italic">
            {user.email || "Enter Your Email Address"}
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
            <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold uppercase tracking-wider">
              Premium Account
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-bold uppercase tracking-wider">
              Verified Seller
            </span>
          </div>
        </div>
      </motion.div>

      {/* Profile settings form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6 lg:p-8 space-y-6"
        >
          <div className="flex items-center gap-3">
            <UserCircle2 className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-text-primary">Personal Details</h3>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted ml-1 uppercase">Full Name</label>
              <div className="relative group">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  value={formData.name}
                  placeholder="Enter your full name"
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 bg-surface-2 border border-border rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted ml-1 uppercase">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  value={formData.email}
                  placeholder="Enter your professional email"
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 bg-surface-2 border border-border rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted ml-1 uppercase">Phone Number</label>
              <div className="relative group">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
                <input 
                  type="tel" 
                  value={formData.phone}
                  placeholder="+1 (000) 000-0000"
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 bg-surface-2 border border-border rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20" 
                />
              </div>
            </div>
          </div>

          <div className="pt-4">
             <button 
              onClick={handleSave}
              disabled={isSaving}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all",
                success ? "bg-emerald-500 text-white" : "bg-primary hover:bg-primary-hover text-white shadow-glow-sm"
              )}
            >
              {isSaving ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : success ? (
                <>
                  <CheckCircle2 className="w-5 h-5" /> Saved Successfully!
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" /> Update Profile
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Account security etc. */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.2 }}
           className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-6 lg:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-text-primary">Account Security</h3>
            </div>
            
            <button className="w-full flex items-center justify-between p-4 bg-surface-2 hover:bg-surface-3 border border-border rounded-xl transition-all group">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                <span className="text-sm font-medium text-text-secondary">Password & Authentication</span>
              </div>
              <Save className="w-4 h-4 text-muted" />
            </button>

            <button className="w-full flex items-center justify-between p-4 bg-surface-2 hover:bg-surface-3 border border-border rounded-xl transition-all group">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-muted group-hover:text-emerald-400 transition-colors" />
                <span className="text-sm font-medium text-text-secondary">Two-Factor Authentication</span>
              </div>
              <span className="text-[10px] bg-amber-500/10 text-amber-500 font-bold px-2 py-1 rounded">NOT ENABLED</span>
            </button>
          </div>

          <div className="glass-card rounded-2xl p-6 lg:p-8 space-y-5 border border-danger/10">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-danger" />
              <h3 className="font-bold text-text-primary">Danger Zone</h3>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-danger/10 hover:bg-danger text-danger hover:text-white border border-danger/20 rounded-xl text-sm font-bold transition-all">
              Delete Account Permanently
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
