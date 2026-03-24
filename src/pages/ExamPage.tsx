import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useExamDetails } from "@/hooks/useExamDetails";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const questionTypeLabels: Record<string, string> = {
  SINGLE_CHOICE: "单选题",
  MULTIPLE_CHOICE: "多选题",
  TRUE_FALSE: "判断题",
  SHORT_ANSWER: "简答题",
};

export function ExamPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { exam, loading, error, submitExam } = useExamDetails(id || "");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswer = (
    questionId: string,
    answer: string,
    isMultiple = false,
  ) => {
    if (isMultiple) {
      setAnswers((prev) => {
        const current = prev[questionId] || "";
        const currentAnswers = current ? current.split(",") : [];
        if (currentAnswers.includes(answer)) {
          return {
            ...prev,
            [questionId]: currentAnswers.filter((a) => a !== answer).join(","),
          };
        }
        return { ...prev, [questionId]: [...currentAnswers, answer].join(",") };
      });
    } else {
      setAnswers((prev) => ({ ...prev, [questionId]: answer }));
    }
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await submitExam(answers);
      navigate(`/exam/${id}/result`);
    } catch {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-comic-gray-100">
        <Card className="p-8 text-center">
          <div className="text-comic-gray-600">正在加载试卷...</div>
        </Card>
      </div>
    );
  }

  if (error || !exam) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-comic-gray-100">
        <Card className="p-8 text-center">
          <h2 className="text-lg font-marker mb-2 text-comic-gray-800">
            加载失败
          </h2>
          <p className="text-comic-gray-600 mb-6">{error || "试卷不存在"}</p>
          <Button onClick={() => navigate("/dashboard")}>返回首页</Button>
        </Card>
      </div>
    );
  }

  const currentQuestion = exam.questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / exam.questions.length) * 100;

  return (
    <div className="min-h-screen bg-comic-gray-100">
      <header className="sticky top-0 z-50 bg-comic-white border-b-3 border-comic-black">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <h1 className="font-marker text-comic-gray-800 truncate">
              {exam.title}
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-sm text-comic-gray-600 hidden sm:inline">
                已答 <span className="font-medium">{answeredCount}</span>/
                {exam.questions.length}
              </span>
              <Badge
                variant={
                  timeLeft < 300
                    ? "danger"
                    : timeLeft < 600
                      ? "warning"
                      : "muted"
                }
              >
                {formatTime(timeLeft)}
              </Badge>
              <Button size="sm" onClick={() => setShowConfirm(true)}>
                提交
              </Button>
            </div>
          </div>
          <div className="mt-3 h-2 bg-comic-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-comic-gray-800 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 md:py-8">
        <Card className="p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-comic-gray-200 flex-wrap">
            <Badge variant="muted">
              {currentIndex + 1}/{exam.questions.length}
            </Badge>
            <Badge variant="muted">
              {questionTypeLabels[currentQuestion.question.type] || "题目"}
            </Badge>
            <span className="text-sm text-comic-gray-600 ml-auto">
              {currentQuestion.score}分
            </span>
          </div>

          <div className="mb-8">
            <h2 className="text-lg md:text-xl text-comic-gray-800">
              {currentQuestion.question.stem}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQuestion.question.type === "SHORT_ANSWER" ? (
              <textarea
                value={answers[currentQuestion.question.id] || ""}
                onChange={(e) =>
                  handleAnswer(currentQuestion.question.id, e.target.value)
                }
                className="input-comic min-h-[160px] resize-none"
                placeholder="请输入你的答案..."
              />
            ) : currentQuestion.question.type === "TRUE_FALSE" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { value: "true", label: "正确" },
                  { value: "false", label: "错误" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      handleAnswer(
                        currentQuestion.question.id,
                        option.value,
                        false,
                      )
                    }
                    className={`p-4 border-2 rounded-sm text-left transition-all ${
                      answers[currentQuestion.question.id] === option.value
                        ? "border-comic-black bg-comic-gray-100"
                        : "border-comic-gray-300 hover:border-comic-gray-600"
                    }`}
                  >
                    <span className="font-medium">{option.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {currentQuestion.question.options?.map((option) => {
                  const selectedAnswers = (
                    answers[currentQuestion.question.id] || ""
                  )
                    .split(",")
                    .filter(Boolean);
                  const isSelected = selectedAnswers.includes(option.id);
                  const isMultiple =
                    currentQuestion.question.type === "MULTIPLE_CHOICE";

                  return (
                    <button
                      key={option.id}
                      onClick={() =>
                        handleAnswer(
                          currentQuestion.question.id,
                          option.id,
                          isMultiple,
                        )
                      }
                      className={`w-full p-4 border-2 rounded-sm text-left transition-all ${
                        isSelected
                          ? "border-comic-black bg-comic-gray-100"
                          : "border-comic-gray-300 hover:border-comic-gray-600"
                      }`}
                    >
                      <span className="font-medium">{option.content}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Card>

        <div className="flex items-center justify-between gap-4">
          <Button
            variant="secondary"
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
          >
            ← 上一题
          </Button>

          <div className="flex-1 overflow-x-auto">
            <div className="flex gap-1.5 justify-center min-w-max px-2">
              {exam.questions.map((q, idx) => {
                const isAnswered = !!answers[q.question.id];
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.question.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-9 h-9 rounded-sm text-sm font-medium transition-colors ${
                      isCurrent
                        ? "bg-comic-gray-800 text-comic-white"
                        : isAnswered
                          ? "bg-comic-gray-200 text-comic-gray-800"
                          : "bg-comic-gray-100 text-comic-gray-600"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={() =>
              setCurrentIndex((prev) =>
                Math.min(exam.questions.length - 1, prev + 1),
              )
            }
            disabled={currentIndex === exam.questions.length - 1}
          >
            下一题 →
          </Button>
        </div>
      </main>

      {showConfirm && (
        <div className="fixed inset-0 bg-comic-gray-800/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="p-6 max-w-sm w-full">
            <h3 className="text-lg font-marker mb-2">确认提交</h3>
            <p className="text-comic-gray-600 mb-4">
              已回答 {answeredCount}/{exam.questions.length} 题
              {answeredCount < exam.questions.length && (
                <span className="block mt-1 text-sm">
                  未作答的题目将按 0 分计算
                </span>
              )}
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowConfirm(false)}
                className="flex-1"
              >
                继续答题
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? "提交中..." : "确认提交"}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
