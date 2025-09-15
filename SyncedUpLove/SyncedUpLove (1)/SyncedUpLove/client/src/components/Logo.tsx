export default function Logo({ className = "", light = false }: { className?: string, light?: boolean }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`w-8 h-8 rounded-full ${light ? 'bg-white' : 'bg-primary'} flex items-center justify-center`}>
        <span className={`text-lg font-bold ${light ? 'text-primary' : 'text-white'}`}>S</span>
      </div>
      <span className={`text-xl font-bold ${light ? 'text-white' : 'text-primary'}`}>
        SyncedUp
      </span>
    </div>
  );
}