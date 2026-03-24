import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { axiosInstance } from "@/lib/axios";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

interface HistoryExam {
  id: string;
  title: string;
  status: string;
  score?: number;
  totalScore: number;
  createdAt: string;
}

export function HistoryPage() {
  const [exams, setExams] = useState<HistoryExam[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axiosInstance.get("/history");
        setExams(res.data.exams || []);
      } catch (err) {
        console.error("Failed to fetch history:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "SUBMITTED":
        return "待批改";
      case "GRADED":
        return "已完成";
      default:
        return status;
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-marker text-comic-gray-800 mb-4">
        历史记录
      </h1>
      <Card className="p-6">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        ) : exams.length > 0 ? (
          <div className="space-y-3">
            {exams.map((exam) => (
              <Link
                key={exam.id}
                to={`/exam/${exam.id}/result`}
                className="flex items-center justify-between p-4 rounded-sm border-2 border-comic-gray-200 hover:border-comic-gray-400 hover:bg-comic-gray-50 transition-colors"
              >
                <div>
                  <div className="font-medium text-comic-gray-800">
                    {exam.title}
                  </div>
                  <div className="text-sm text-comic-gray-500">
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
                <div className="text-right">
                  {exam.status === "GRADED" && exam.score !== undefined ? (
                    <div className="font-marker text-lg text-comic-gray-800">
                      {exam.score}/{exam.totalScore}
                    </div>
                  ) : (
                    <span className="text-sm text-comic-gray-500">
                      {getStatusLabel(exam.status)}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-comic-gray-600 text-center py-8">暂无历史记录</p>
        )}
      </Card>
    </div>
  );
}
