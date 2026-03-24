import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { axiosInstance } from "@/lib/axios";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";

interface QuestionObject {
  id: string;
  stem: string;
  type: string;
  answer: string;
  explanation: string | null;
  options?: { id: string; content: string; isCorrect: boolean }[];
}

interface ExamPaperQuestionItem {
  id: string;
  questionId: string;
  score: number;
  question: QuestionObject;
}

interface ExamAnswerItem {
  id: string;
  questionId: string;
  answerContent: string;
  score: number | null;
  isCorrect: boolean | null;
  gradedBy: string;
  question: QuestionObject;
}

interface ExamResultData {
  id: string;
  title: string;
  status: string;
  totalScore: number | null;
  gradedAt: string | null;
  questions: ExamPaperQuestionItem[];
  answers: ExamAnswerItem[];
  result: {
    totalScore: number;
    summary: string;
    strengths: string;
    weaknesses: string;
    suggestions: string;
  } | null;
}

const questionTypeLabels: Record<string, string> = {
  SINGLE_CHOICE: "单选题",
  MULTIPLE_CHOICE: "多选题",
  TRUE_FALSE: "判断题",
  SHORT_ANSWER: "简答题",
};

export function ExamResultPage() {
  const { id } = useParams<{ id: string }>();
  const [exam, setExam] = useState<ExamResultData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResult = async () => {
      if (!id) return;
      try {
        const res = await axiosInstance.get(`/exam/${id}`);
        setExam(res.data);
      } catch (err: any) {
        setError(err.response?.data?.error || "加载失败");
      } finally {
        setLoading(false);
      }
    };
    fetchResult();

    const pollInterval = setInterval(async () => {
      if (!id) return;
      try {
        const res = await axiosInstance.get(`/exam/${id}`);
        const data = res.data;
        if (data.status === "GRADED") {
          setExam(data);
          clearInterval(pollInterval);
        } else {
          setExam((prev) =>
            prev ? { ...prev, totalScore: data.totalScore } : data,
          );
        }
      } catch {}
    }, 2000);

    return () => clearInterval(pollInterval);
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-marker text-comic-gray-800">答题结果</h1>
        </div>
        <Card className="p-6 mb-6">
          <Skeleton className="h-32 w-full mb-4" />
          <Skeleton className="h-48 w-full" />
        </Card>
      </div>
    );
  }

  if (error || !exam) {
    return (
      <div className="max-w-3xl mx-auto">
        <Card className="p-6 mb-6">
          <p className="text-center text-comic-gray-600 py-8">
            {error || "无法加载答题结果"}
          </p>
          <Link to="/dashboard">
            <Button variant="secondary" className="w-full">
              返回首页
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const isGrading = exam.status !== "GRADED";
  const objectiveQuestions = exam.questions.filter(
    (q) => q.question.type !== "SHORT_ANSWER",
  );
  const subjectiveQuestions = exam.questions.filter(
    (q) => q.question.type === "SHORT_ANSWER",
  );
  const objectiveMaxScore = objectiveQuestions.length * 10;
  const objectiveScore = exam.answers
    .filter((a) => a.gradedBy === "AUTO")
    .reduce((sum, a) => sum + (a.score || 0), 0);
  const correctCount = exam.answers.filter((a) => a.isCorrect === true).length;
  const maxScore = exam.questions.length * 10;
  const totalScore = exam.totalScore ?? 0;
  const scorePercentage =
    maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const parseList = (str: string | null | undefined): string[] => {
    if (!str) return [];
    return str.split(";").filter(Boolean);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-marker text-comic-gray-800">
          {exam.title}
        </h1>
        <p className="text-comic-gray-600 mt-1">答题结果</p>
      </div>

      <Card className="p-6 mb-6">
        <div className="text-center py-4">
          {isGrading && (
            <div className="mb-3 text-sm text-comic-gray-500">
              <span className="inline-block animate-pulse">
                {subjectiveQuestions.length > 0 ? "AI 批改中..." : "加载中..."}
              </span>
            </div>
          )}
          <div className="text-5xl font-marker text-comic-gray-800 mb-2">
            {totalScore}/{maxScore}
          </div>
          <div className="text-comic-gray-600 mb-1">总分</div>
          <div className="text-comic-gray-500 text-sm mb-2">
            客观题 {objectiveScore}/{objectiveMaxScore}
            {isGrading && subjectiveQuestions.length > 0 && (
              <span className="text-comic-gray-400"> + 主观题待 AI 批改</span>
            )}
          </div>
          <div className="text-comic-gray-500 text-sm mb-3">
            正确 {correctCount}/{exam.questions.length} 题
          </div>
          <Badge variant={scorePercentage >= 60 ? "success" : "danger"}>
            {scorePercentage}% 正确率
          </Badge>
        </div>
      </Card>

      {exam.result ? (
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-marker mb-4">AI 分析</h2>
          <p className="text-comic-gray-700 mb-4">{exam.result.summary}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-comic-gray-800 mb-2">掌握较好</h3>
              <ul className="text-sm text-comic-gray-600 space-y-1">
                {parseList(exam.result.strengths).map((s, i) => (
                  <li key={i}>- {s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-comic-gray-800 mb-2">需加强</h3>
              <ul className="text-sm text-comic-gray-600 space-y-1">
                {parseList(exam.result.weaknesses).map((w, i) => (
                  <li key={i}>- {w}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      ) : isGrading ? (
        <Card className="p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-comic-gray-300 border-t-comic-gray-800 rounded-full animate-spin" />
            <span className="text-comic-gray-600">AI 正在分析答题情况...</span>
          </div>
        </Card>
      ) : null}

      <Card className="p-6 mb-6">
        <h2 className="text-lg font-marker mb-4">答题详情</h2>
        <div className="space-y-4">
          {exam.questions.map((item, index) => {
            const answer = exam.answers.find(
              (a) => a.question.id === item.question.id,
            );
            const isCorrect = answer?.isCorrect ?? false;

            return (
              <div
                key={item.question.id}
                className={`p-4 rounded-sm border-2 ${
                  isCorrect
                    ? "border-comic-green-200 bg-comic-green-50"
                    : "border-comic-red-200 bg-comic-red-50"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={isCorrect ? "success" : "danger"}>
                    {index + 1}
                  </Badge>
                  <Badge variant="muted">
                    {questionTypeLabels[item.question.type] ||
                      item.question.type}
                  </Badge>
                  <span className="text-sm text-comic-gray-500 ml-auto">
                    {answer?.score ?? 0}/{item.score} 分
                  </span>
                </div>
                <p className="text-comic-gray-800 mb-2">{item.question.stem}</p>
                <div className="text-sm space-y-1">
                  <p className="text-comic-gray-600">
                    <span className="font-medium">你的答案：</span>
                    {(() => {
                      const userAnswer = answer?.answerContent || "";
                      if (!userAnswer) return "未作答";

                      if (item.question.type === "TRUE_FALSE") {
                        return userAnswer === "true" ? "正确" : "错误";
                      }

                      if (item.question.type === "SHORT_ANSWER") {
                        return userAnswer;
                      }

                      if (
                        item.question.options &&
                        item.question.options.length > 0
                      ) {
                        const optionMap = new Map(
                          item.question.options.map((o) => [o.id, o.content]),
                        );
                        if (item.question.type === "MULTIPLE_CHOICE") {
                          const selectedIds = userAnswer.split(",");
                          return (
                            selectedIds
                              .map((id) => optionMap.get(id))
                              .filter(Boolean)
                              .join(", ") || userAnswer
                          );
                        }
                        return optionMap.get(userAnswer) || userAnswer;
                      }

                      return userAnswer;
                    })()}
                  </p>
                  {!isCorrect && (
                    <p className="text-comic-green-600">
                      <span className="font-medium">正确答案：</span>
                      {item.question.answer}
                    </p>
                  )}
                  {item.question.explanation && (
                    <p className="text-comic-gray-500 mt-2 text-xs">
                      解析: {item.question.explanation}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="flex gap-4">
        <Link to="/dashboard" className="flex-1">
          <Button variant="secondary" className="w-full">
            返回首页
          </Button>
        </Link>
        <Link to="/exam/create" className="flex-1">
          <Button className="w-full">继续练习</Button>
        </Link>
      </div>
    </div>
  );
}
