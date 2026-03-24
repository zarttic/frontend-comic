import { useState, useEffect, useCallback } from "react";
import { axiosInstance } from "@/lib/axios";

export interface DashboardStats {
  examCount: number;
  mistakeCount: number;
  generatingCount: number;
  averageScore: number;
}

export interface RecentExam {
  id: string;
  title: string;
  score?: number;
  status: string;
  createdAt: string;
}

export function useDashboardData() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentExams, setRecentExams] = useState<RecentExam[]>([]);
  const [generatingExams, setGeneratingExams] = useState<RecentExam[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [statsRes, examsRes] = await Promise.all([
        axiosInstance.get("/dashboard/stats"),
        axiosInstance.get("/dashboard/exams"),
      ]);
      setStats(statsRes.data);

      const allExams: RecentExam[] = examsRes.data.exams || [];

      const generating = allExams.filter(
        (e: RecentExam) => e.status === "GENERATING",
      );
      const done = allExams.filter(
        (e: RecentExam) => e.status !== "GENERATING",
      );

      setGeneratingExams(generating);
      setRecentExams(done);
    } catch (err: any) {
      setError(err.response?.data?.error || "加载失败");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    stats,
    recentExams,
    generatingExams,
    loading,
    error,
    refetch: fetchData,
  };
}
