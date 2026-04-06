"use client";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "No transactions found",
  description = "Try adjusting your search or filter to find what you're looking for.",
}: EmptyStateProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 px-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* 3D-style illustration */}
      <div className="relative mb-8">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl scale-150" />
          {/* Main circle */}
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-surface-2 to-surface-3 border border-border flex items-center justify-center shadow-card">
            {/* Inner ring */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center">
              <Search className="w-8 h-8 text-primary opacity-70" />
            </div>
            {/* Orbiting dot */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-glow-sm" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <h3 className="text-xl font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary text-sm text-center max-w-xs">{description}</p>

      <div className="mt-6 flex items-center gap-2 text-xs text-muted">
        <SlidersHorizontal className="w-3.5 h-3.5" />
        <span>Try clearing filters or searching with different keywords</span>
      </div>
    </motion.div>
  );
}
