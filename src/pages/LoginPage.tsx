import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Alert } from "@/components/ui/Alert";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const from = (location.state as any)?.from?.pathname || "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch {
      // error is handled in store
    }
  };

  return (
    <div className="text-center">
      <div className="mb-8">
        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-sm bg-comic-gray-800 flex items-center justify-center border-2 border-comic-black shadow-sketch">
            <span className="text-comic-white font-marker text-sm">BI</span>
          </div>
          <span className="font-marker text-comic-gray-800">
            BigData Interview
          </span>
        </Link>
        <h1 className="text-xl font-marker text-comic-gray-800">登录账号</h1>
        <p className="text-sm text-comic-gray-600 mt-1">
          欢迎回来，继续你的面试准备
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-comic p-6 space-y-4">
        {error && <Alert variant="danger">{error}</Alert>}

        <div className="space-y-2 text-left">
          <label
            htmlFor="email"
            className="text-sm font-comic font-medium text-comic-gray-800"
          >
            邮箱
          </label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
          />
        </div>

        <div className="space-y-2 text-left">
          <label
            htmlFor="password"
            className="text-sm font-comic font-medium text-comic-gray-800"
          >
            密码
          </label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="输入密码"
            required
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? "登录中..." : "登录"}
        </Button>

        <p className="text-center text-sm text-comic-gray-600">
          还没有账号？{" "}
          <Link
            to="/register"
            className="text-comic-gray-800 font-medium hover:underline"
          >
            立即注册
          </Link>
        </p>
      </form>
    </div>
  );
}
