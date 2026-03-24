import { useState, useEffect } from "react";
import { axiosInstance } from "@/lib/axios";

export interface ExamQuestion {
  id: string;
  stem: string;
  type: string;
  options?: { id: string; content: string }[];
  source?: string;
}

export interface ExamData {
  id: string;
  title: string;
  status: string;
  questions: Array<{
    question: ExamQuestion;
    score: number;
  }>;
}

export function useExamDetails(examId: string) {
  const [exam, setExam] = useState<ExamData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExam = async () => {
    try {
      const res = await axiosInstance.get(`/exam/${examId}`);
      setExam(res.data);
    } catch (err: any) {
      setError(err.response?.data?.error || "加载失败");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExam();
  }, [examId]);

  const submitExam = async (answers: Record<string, string>) => {
    const res = await axiosInstance.post(`/exam/${examId}/submit`, {
      answers,
    });
    return res.data;
  };

  return { exam, loading, error, submitExam, refetch: fetchExam };
}
