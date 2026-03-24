import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/auth";
import { Button } from "@/components/ui/Button";

const NAV_ITEMS = [
  { href: "/dashboard", label: "个人中心" },
  { href: "/flashcards", label: "闪卡" },
  { href: "/exam/create", label: "创建试卷" },
  { href: "/history", label: "历史记录" },
  { href: "/mistakes", label: "错题本" },
];

export function Header() {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const isLoggedIn = !!user;

  return (
    <header className="sticky top-0 z-50 bg-comic-white border-b-3 border-comic-black">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-sm bg-comic-gray-800 flex items-center justify-center border-3 border-comic-black shadow-sketch">
            <span className="text-comic-white font-marker text-sm">BI</span>
          </div>
          <span className="font-marker text-comic-gray-800 hidden sm:block">
            BigData Interview
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {isLoggedIn ? (
            <>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-3 py-2 text-sm font-comic rounded-sm transition-colors ${
                    location.pathname === item.href
                      ? "bg-comic-gray-200 text-comic-black"
                      : "text-comic-gray-600 hover:text-comic-black hover:bg-comic-gray-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              {user?.role === "ADMIN" && (
                <Link
                  to="/admin/questions"
                  className={`px-3 py-2 text-sm font-comic rounded-sm transition-colors ${
                    location.pathname?.startsWith("/admin")
                      ? "bg-comic-gray-200 text-comic-black"
                      : "text-comic-gray-600 hover:text-comic-black hover:bg-comic-gray-100"
                  }`}
                >
                  管理
                </Link>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={logout}
                className="ml-2"
              >
                退出
              </Button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-comic text-comic-gray-600 hover:text-comic-black transition-colors"
              >
                登录
              </Link>
              <Link to="/register">
                <Button size="sm">注册</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
