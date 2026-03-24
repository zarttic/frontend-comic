import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Alert } from "@/components/ui/Alert";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setPasswordError("");

    if (password !== confirmPassword) {
      setPasswordError("两次密码输入不一致");
      return;
    }

    if (password.length < 6) {
      setPasswordError("密码至少6个字符");
      return;
    }

    try {
      await register(email, password, name || undefined);
      navigate("/login", { replace: true });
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
        <h1 className="text-xl font-marker text-comic-gray-800">注册账号</h1>
        <p className="text-sm text-comic-gray-600 mt-1">
          创建账号，开始你的面试准备
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-comic p-6 space-y-4">
        {error && <Alert variant="danger">{error}</Alert>}

        {passwordError && <Alert variant="danger">{passwordError}</Alert>}

        <div className="space-y-2 text-left">
          <label
            htmlFor="name"
            className="text-sm font-comic font-medium text-comic-gray-800"
          >
            姓名（可选）
          </label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="你的姓名"
          />
        </div>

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
            placeholder="至少6个字符"
            required
          />
        </div>

        <div className="space-y-2 text-left">
          <label
            htmlFor="confirmPassword"
            className="text-sm font-comic font-medium text-comic-gray-800"
          >
            确认密码
          </label>
          <Input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="再次输入密码"
            required
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? "注册中..." : "注册"}
        </Button>

        <p className="text-center text-sm text-comic-gray-600">
          已有账号？{" "}
          <Link
            to="/login"
            className="text-comic-gray-800 font-medium hover:underline"
          >
            立即登录
          </Link>
        </p>
      </form>
    </div>
  );
}
