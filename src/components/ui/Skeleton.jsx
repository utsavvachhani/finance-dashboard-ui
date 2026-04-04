export default function Skeleton({ className = "" }) {
  return (
    <div 
      className={`rounded-lg animate-pulse bg-slate-200 dark:bg-white/5 ${className}`} 
      style={{
        backgroundSize: '200% 100%'
      }}
      aria-hidden="true" 
    />
  );
}
