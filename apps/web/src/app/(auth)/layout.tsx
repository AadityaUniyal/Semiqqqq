export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 z-0 opacity-50" />
      <div className="z-10 w-full flex justify-center">
        {children}
      </div>
    </div>
  );
}
