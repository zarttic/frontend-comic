import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/auth";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const FEATURES = [
  {
    title: "AI 智能组卷",
    description: "根据岗位方向、难度、知识点智能生成面试试卷",
  },
  {
    title: "AI 自动批改",
    description: "客观题自动评分，主观题 AI 评分并给出详细反馈",
  },
  { title: "能力诊断", description: "分析薄弱项，提供个性化复习建议" },
  { title: "错题复盘", description: "自动收集错题，反复练习直到掌握" },
];

const HOT_TAGS = [
  "Spark",
  "Hive",
  "Flink",
  "Kafka",
  "Hadoop",
  "SQL",
  "数据仓库",
  "Linux",
  "Java",
  "分布式",
];

const TOPICS = [
  { label: "大数据开发", href: "/exam/create?direction=BIGDATA_DEV" },
  { label: "数仓开发", href: "/exam/create?direction=DATA_WAREHOUSE_DEV" },
  { label: "实时计算", href: "/exam/create?direction=REAL_TIME_COMPUTING" },
  { label: "数据工程", href: "/exam/create?direction=DATA_ENGINEERING" },
];

export function HomePage() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-comic-gray-100">
      <header className="bg-comic-white border-b-3 border-comic-black">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-sm bg-comic-gray-800 flex items-center justify-center border-2 border-comic-black shadow-sketch">
              <span className="text-comic-white font-marker text-sm">BI</span>
            </div>
            <span className="font-marker text-comic-gray-800 hidden sm:block">
              BigData Interview
            </span>
          </div>
          <nav className="flex items-center gap-2">
            {user ? (
              <Link to="/dashboard">
                <Button variant="secondary" size="sm">
                  个人中心
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    登录
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">注册</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <section className="py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-marker text-comic-black mb-6">
          专业的大数据面试
          <span className="text-stroke-2 text-comic-white">学习平台</span>
        </h1>
        <p className="text-lg text-comic-gray-600 mb-10 max-w-2xl mx-auto">
          覆盖 Hadoop、Hive、Spark、Flink、Kafka 等核心技术栈。AI
          智能组卷、自动批改、精准诊断你的面试能力。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/exam/create">
            <Button size="lg" className="px-8">
              开始模拟面试
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="secondary" size="lg" className="px-8">
              免费注册
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-comic-white border-y-3 border-comic-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-marker text-center mb-10">核心功能</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="card-comic p-6 hover:-translate-y-1 transition-transform"
              >
                <h3 className="font-marker text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-comic-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-marker mb-8">热门方向</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {TOPICS.map((topic) => (
              <Link key={topic.href} to={topic.href}>
                <Badge
                  variant="muted"
                  className="px-4 py-2 text-base hover:bg-comic-gray-200 transition-colors"
                >
                  {topic.label}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-comic-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-marker mb-8">热门标签</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {HOT_TAGS.map((tag) => (
              <Link
                key={tag}
                to={`/exam/create?tag=${encodeURIComponent(tag)}`}
              >
                <Badge
                  variant="muted"
                  className="hover:bg-comic-gray-300 transition-colors"
                >
                  {tag}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t-3 border-comic-black">
        <div className="max-w-6xl mx-auto text-center text-sm text-comic-gray-600">
          BigData Interview AI
        </div>
      </footer>
    </div>
  );
}
