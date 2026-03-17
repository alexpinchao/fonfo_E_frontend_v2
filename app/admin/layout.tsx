import { AdminHeader } from "@/components/layout/AdminHeader";
import { SessionGuard } from "@/components/auth/SessionGuard";


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nuestro nuevo header con el botón de logout */}
      {/* 2. Colocar el vigilante (es invisible hasta que se necesite) */}
      <SessionGuard />
      <AdminHeader /> 
      
      <main className="p-6">
        {children}
      </main>
    </div>
  );
}