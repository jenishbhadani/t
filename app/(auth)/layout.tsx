export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen max-h-screen overflow-hidden bg-white">
      {children}
    </div>
  );
}
