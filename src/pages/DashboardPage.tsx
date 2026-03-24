import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/auth";
import { useDashboardData } from "@/hooks/useDashboard";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";

export function DashboardPage() {
  const { user } = useAuthStore();
  const { stats, recentExams, generatingExams, loading, refetch } =
    useDashboardData();
  const displayName = user?.name || user?.email?.split("@")[0] || "用户";

  return (
    <div>
      <section className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-marker text-comic-gray-800">
              欢迎回来，{displayName}
            </h1>
            <p className="text-comic-gray-600 mt-1">
              继续你的大数据面试准备之旅
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={refetch}>
            刷新
          </Button>
        </div>
      </section>

      {generatingExams.length > 0 && (
        <Card className="p-6 mb-6 border-2 border-dashed border-comic-gray-400">
          <h2 className="text-lg font-marker mb-4">试卷生成中</h2>
          <div className="space-y-2 mb-4">
            {generatingExams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between p-3 rounded-sm bg-comic-gray-100 border border-comic-gray-200"
              >
                <span className="font-medium text-comic-gray-800">
                  {exam.title}
                </span>
                <span className="text-sm text-comic-gray-500">
                  AI 正在生成...
                </span>
              </div>
            ))}
          </div>
          <p className="text-sm text-comic-gray-500">
            试卷生成完成后会自动出现在"待做试卷"中，请稍候刷新查看
          </p>
        </Card>
      )}

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-5">
          {loading ? (
            <Skeleton className="h-8 w-16" />
          ) : (
            <div className="text-2xl font-marker text-comic-gray-800">
              {stats?.examCount || 0}
            </div>
          )}
          <div className="text-sm text-comic-gray-600">已完成试卷</div>
        </Card>

        <Card className="p-5">
          {loading ? (
            <Skeleton className="h-8 w-16" />
          ) : (
            <div className="text-2xl font-marker text-comic-gray-800">
              {stats?.averageScore ? Math.round(stats.averageScore) : 0}
            </div>
          )}
          <div className="text-sm text-comic-gray-600">平均得分</div>
        </Card>

        <Card className="p-5">
          {loading ? (
            <Skeleton className="h-8 w-16" />
          ) : (
            <div className="text-2xl font-marker text-comic-gray-800">
              {stats?.mistakeCount || 0}
            </div>
          )}
          <div className="text-sm text-comic-gray-600">错题收录</div>
        </Card>

        <Card className="p-5">
          <div className="text-2xl font-marker text-comic-gray-800">
            {user?.role === "ADMIN" ? "管理员" : "用户"}
          </div>
          <div className="text-sm text-comic-gray-600">账号类型</div>
        </Card>
      </section>

      <section className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-marker mb-4">快速开始</h2>
          <div className="space-y-3">
            <Link
              to="/exam/create"
              className="flex items-center gap-4 p-4 rounded-sm border-2 border-dashed border-comic-gray-300 hover:border-comic-gray-800 hover:bg-comic-gray-50 transition-colors"
            >
              <div className="w-11 h-11 rounded-sm bg-comic-gray-100 flex items-center justify-center border-2 border-comic-gray-400">
                <span className="text-xl">🚀</span>
              </div>
              <div>
                <div className="font-medium text-comic-gray-800">
                  开始模拟面试
                </div>
                <div className="text-sm text-comic-gray-600">
                  AI 智能生成面试试卷
                </div>
              </div>
            </Link>
            <Link
              to="/flashcards"
              className="flex items-center gap-4 p-4 rounded-sm border-2 border-dashed border-comic-gray-300 hover:border-comic-gray-800 hover:bg-comic-gray-50 transition-colors"
            >
              <div className="w-11 h-11 rounded-sm bg-comic-gray-100 flex items-center justify-center border-2 border-comic-gray-400">
                <span className="text-xl">📚</span>
              </div>
              <div>
                <div className="font-medium text-comic-gray-800">闪记卡</div>
                <div className="text-sm text-comic-gray-600">
                  快速浏览题目记忆
                </div>
              </div>
            </Link>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-marker mb-4">试卷记录</h2>
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : recentExams.length > 0 ? (
            <div className="space-y-3">
              {recentExams.slice(0, 5).map((exam) => (
                <Link
                  key={exam.id}
                  to={
                    exam.status === "GRADED"
                      ? `/exam/${exam.id}/result`
                      : `/exam/${exam.id}`
                  }
                  className="flex items-start justify-between p-4 rounded-sm border border-comic-gray-200 hover:border-comic-gray-400 hover:bg-comic-gray-50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-comic-gray-800 mb-1">
                      {exam.title}
                    </div>
                    <div className="text-xs text-comic-gray-400">
                      {new Date(
                        exam.createdAt.replace("Z", "+08:00"),
                      ).toLocaleString("zh-CN", {
                        timeZone: "Asia/Shanghai",
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                      })}
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <span className="inline-block px-2 py-1 text-sm rounded-sm border border-comic-gray-300 text-comic-gray-600">
                      {exam.status === "GRADED"
                        ? "已完成"
                        : exam.status === "SUBMITTED"
                          ? "待批改"
                          : exam.status === "DRAFT"
                            ? "未做"
                            : exam.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-comic-gray-600 text-center py-8">暂无试卷记录</p>
          )}
        </Card>
      </section>
    </div>
  );
}
