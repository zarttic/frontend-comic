import { Outlet } from "react-router-dom";
import { Header } from "@/components/Header";

export function MainLayout() {
  return (
    <div className="min-h-screen bg-comic-gray-100">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
