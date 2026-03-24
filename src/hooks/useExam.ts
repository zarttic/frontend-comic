import { useState } from "react";
import { axiosInstance } from "@/lib/axios";

export interface CreateExamParams {
  jobDirection: string;
  difficulty: string;
  questionCount: number;
  tags: string[];
  generationMode: "AI_GENERATE" | "DATABASE_PULL";
}

export interface CreateExamResult {
  id: string;
  status: string;
  message: string;
}

export function useCreateExam() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createExam = async (
    params: CreateExamParams,
  ): Promise<CreateExamResult> => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosInstance.post<CreateExamResult>(
        "/exam/create",
        params,
      );
      return res.data;
    } catch (err: any) {
      const message = err.response?.data?.error || "创建失败";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { createExam, loading, error };
}
