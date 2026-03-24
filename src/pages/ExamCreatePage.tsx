import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateExam } from "@/hooks/useExam";
import type { CreateExamResult } from "@/hooks/useExam";
import { axiosInstance } from "@/lib/axios";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Alert } from "@/components/ui/Alert";
import { GeneratingOverlay } from "@/components/ui/Spinner";

interface JobOption {
  value: string;
  label: string;
}

interface JobCategory {
  label: string;
  options: JobOption[];
}

const JOB_CATEGORIES: JobCategory[] = [
  {
    label: "大数据开发",
    options: [
      { value: "BIGDATA_DEV", label: "大数据开发" },
      { value: "DATA_WAREHOUSE_DEV", label: "数仓开发" },
      { value: "REAL_TIME_COMPUTING", label: "实时计算" },
      { value: "DATA_ENGINEERING", label: "数据工程" },
    ],
  },
  {
    label: "后端开发",
    options: [
      { value: "JAVA_DEV", label: "Java开发" },
      { value: "GO_DEV", label: "Go开发" },
      { value: "PYTHON_DEV", label: "Python开发" },
    ],
  },
  {
    label: "前端开发",
    options: [
      { value: "WEB_FRONTEND", label: "Web前端" },
      { value: "MOBILE_DEV", label: "移动端" },
    ],
  },
  {
    label: "测试",
    options: [
      { value: "AUTO_TEST", label: "自动化测试" },
      { value: "PERF_TEST", label: "性能测试" },
    ],
  },
];

const DIFFICULTIES = [
  { value: "BEGINNER", label: "初级" },
  { value: "INTERMEDIATE", label: "中级" },
  { value: "ADVANCED", label: "高级" },
];

const QUESTION_COUNTS = [
  { value: 5, label: "5题（快速体验）" },
  { value: 10, label: "10题（推荐）" },
  { value: 20, label: "20题（完整测试）" },
];

const TAGS_BY_CATEGORY: Record<string, string[]> = {
  BIGDATA_DEV: [
    "Spark",
    "Hive",
    "Flink",
    "Kafka",
    "Hadoop",
    "SQL",
    "数据仓库",
    "Linux",
    "分布式",
    "MapReduce",
  ],
  DATA_WAREHOUSE_DEV: [
    "Hive",
    "SparkSQL",
    "数据仓库",
    "维度建模",
    "SQL",
    "ETL",
    "ODS",
    "DWD",
    "DWS",
    "ADS",
  ],
  REAL_TIME_COMPUTING: [
    "Flink",
    "Kafka",
    "SparkStreaming",
    "实时计算",
    "流处理",
    "窗口函数",
    "Watermark",
  ],
  DATA_ENGINEERING: [
    "数据湖",
    "Spark",
    "Flink",
    "Airflow",
    "数据管道",
    "CDC",
    "Kafka",
  ],
  JAVA_DEV: [
    "Java",
    "Spring",
    "SpringBoot",
    "MySQL",
    "Redis",
    "JVM",
    "多线程",
    "并发",
  ],
  GO_DEV: ["Go", "Gin", "Goroutine", "Channel", "微服务", "gRPC", "Redis"],
  PYTHON_DEV: [
    "Python",
    "Django",
    "FastAPI",
    "Flask",
    "Celery",
    "MySQL",
    "Redis",
  ],
  WEB_FRONTEND: [
    "React",
    "Vue",
    "TypeScript",
    "CSS",
    "HTML",
    "JavaScript",
    "Webpack",
    "前端工程化",
  ],
  MOBILE_DEV: ["ReactNative", "Flutter", "iOS", "Android", "移动端"],
  AUTO_TEST: ["Selenium", "Pytest", "JUnit", "自动化测试", "CI/CD", "持续集成"],
  PERF_TEST: [
    "JMeter",
    "LoadRunner",
    "性能测试",
    "压力测试",
    "Jmeter",
    "接口测试",
  ],
};

const ALL_TAGS = Array.from(
  new Set(Object.values(TAGS_BY_CATEGORY).flat()),
).sort();

export function ExamCreatePage() {
  const navigate = useNavigate();
  const { createExam, loading, error } = useCreateExam();
  const [jobDirection, setJobDirection] = useState("BIGDATA_DEV");
  const [difficulty, setDifficulty] = useState("INTERMEDIATE");
  const [questionCount, setQuestionCount] = useState(10);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [generationMode, setGenerationMode] = useState<
    "AI_GENERATE" | "DATABASE_PULL"
  >("AI_GENERATE");
  const [success, setSuccess] = useState<CreateExamResult | null>(null);
  const [generatingExamId, setGeneratingExamId] = useState<string | null>(null);
  const [expandedCategory, setExpandedCategory] =
    useState<string>("大数据开发");

  const currentTags = TAGS_BY_CATEGORY[jobDirection] || ALL_TAGS;

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  useEffect(() => {
    if (!generatingExamId) return;

    const pollInterval = setInterval(async () => {
      try {
        const res = await axiosInstance.get(`/exam/${generatingExamId}`);
        const exam = res.data;
        if (exam.status === "DRAFT") {
          clearInterval(pollInterval);
          navigate(`/exam/${generatingExamId}`);
        }
      } catch (err) {
        console.error("Polling error:", err);
      }
    }, 2000);

    return () => clearInterval(pollInterval);
  }, [generatingExamId, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(null);
    try {
      const result = await createExam({
        jobDirection,
        difficulty,
        questionCount,
        tags: selectedTags,
        generationMode,
      });

      if (result.status === "DRAFT") {
        navigate(`/exam/${result.id}`);
      } else if (generationMode === "AI_GENERATE") {
        setGeneratingExamId(result.id);
      } else {
        setSuccess(result);
      }
    } catch {
      // error is handled in the hook
    }
  };

  return (
    <>
      {generatingExamId && (
        <GeneratingOverlay message="AI 正在生成试卷，请稍候..." />
      )}
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-marker text-comic-gray-800">
            创建模拟试卷
          </h1>
          <p className="text-comic-gray-600 mt-1">
            AI 将根据你的选择智能生成面试题目
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <Alert variant="danger">{error}</Alert>}

          {success && (
            <Alert variant="success">
              <div className="space-y-2">
                <p className="font-medium">{success.message}</p>
                <p className="text-sm">
                  试卷生成需要几分钟时间，请稍候刷新"个人中心"查看。
                </p>
              </div>
            </Alert>
          )}

          <Card className="p-6 space-y-6">
            <div>
              <Label className="mb-3 block">出题方式</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGenerationMode("AI_GENERATE")}
                  className={`p-4 border-3 rounded-sm text-left transition-all ${
                    generationMode === "AI_GENERATE"
                      ? "border-comic-black bg-comic-gray-100"
                      : "border-comic-gray-300 hover:border-comic-gray-600"
                  }`}
                >
                  <span className="font-marker block">AI智能生成</span>
                  <span className="text-xs text-comic-gray-600">
                    AI为您全新生成面试题目
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setGenerationMode("DATABASE_PULL")}
                  className={`p-4 border-3 rounded-sm text-left transition-all ${
                    generationMode === "DATABASE_PULL"
                      ? "border-comic-black bg-comic-gray-100"
                      : "border-comic-gray-300 hover:border-comic-gray-600"
                  }`}
                >
                  <span className="font-marker block">题库随机抽取</span>
                  <span className="text-xs text-comic-gray-600">
                    从现有题库中随机抽取
                  </span>
                </button>
              </div>
            </div>

            <div>
              <Label className="mb-3 block">岗位方向</Label>
              <div className="space-y-3">
                <div className="flex gap-2 flex-wrap border-b-2 border-comic-gray-200 pb-2">
                  {JOB_CATEGORIES.map((category) => (
                    <button
                      key={category.label}
                      type="button"
                      onClick={() => setExpandedCategory(category.label)}
                      className={`px-3 py-1 text-xs font-medium transition-all border-b-2 ${
                        expandedCategory === category.label
                          ? "text-comic-black border-comic-black"
                          : "text-comic-gray-500 border-transparent hover:text-comic-gray-700"
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
                {JOB_CATEGORIES.filter(
                  (cat) => cat.label === expandedCategory,
                ).map((category) => (
                  <div key={category.label} className="flex gap-2 flex-wrap">
                    {category.options.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setJobDirection(option.value);
                          setSelectedTags([]);
                        }}
                        className={`px-4 py-2 rounded-sm text-sm transition-all border-2 ${
                          jobDirection === option.value
                            ? "bg-comic-gray-800 text-comic-white border-comic-black shadow-sketch-sm"
                            : "bg-comic-white text-comic-gray-700 border-comic-gray-300 hover:border-comic-gray-500"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="mb-3 block">难度级别</Label>
              <div className="grid grid-cols-3 gap-3">
                {DIFFICULTIES.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setDifficulty(option.value)}
                    className={`p-3 border-2 rounded-sm text-center transition-all ${
                      difficulty === option.value
                        ? "border-comic-black bg-comic-gray-100"
                        : "border-comic-gray-300 hover:border-comic-gray-600"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="mb-3 block">题目数量</Label>
              <div className="grid grid-cols-3 gap-3">
                {QUESTION_COUNTS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setQuestionCount(option.value)}
                    className={`p-3 border-2 rounded-sm text-center transition-all ${
                      questionCount === option.value
                        ? "border-comic-black bg-comic-gray-100"
                        : "border-comic-gray-300 hover:border-comic-gray-600"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="mb-3 block">知识点标签（可选）</Label>
              <div className="flex flex-wrap gap-2">
                {currentTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagToggle(tag)}
                    className={`px-3 py-1.5 rounded-sm text-sm font-comic transition-all ${
                      selectedTags.includes(tag)
                        ? "bg-comic-gray-800 text-comic-white border-2 border-comic-black"
                        : "bg-comic-gray-100 text-comic-gray-700 border-2 border-transparent hover:border-comic-gray-400"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <p className="text-xs text-comic-gray-500 mt-2">
                不选择则涵盖所有知识点
              </p>
            </div>
          </Card>

          <Button type="submit" disabled={loading} size="lg" className="w-full">
            {loading ? (
              generationMode === "AI_GENERATE" ? (
                "AI 正在生成试卷..."
              ) : (
                "正在从题库抽取..."
              )
            ) : (
              <>
                开始{generationMode === "AI_GENERATE" ? "生成" : "抽取"}试卷 →
              </>
            )}
          </Button>
        </form>
      </div>
    </>
  );
}
