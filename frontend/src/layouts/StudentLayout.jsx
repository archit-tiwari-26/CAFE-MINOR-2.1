import { Outlet } from "react-router-dom";
import { MobileBottomNav } from "../components/navigation/MobileBottomNav";
import { Navbar } from "../components/common/Navbar";

export default function StudentLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-4 py-4 pb-20 max-w-lg mx-auto w-full">
        <Outlet />
      </main>

      <MobileBottomNav />
    </div>
  );
}