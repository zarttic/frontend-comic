import { createBrowserRouter } from "react-router-dom";
import { ProtectedRoute, AdminRoute } from "@/lib/routes";
import { MainLayout } from "@/components/MainLayout";
import { AuthLayout } from "@/components/AuthLayout";
import {
  HomePage,
  LoginPage,
  RegisterPage,
  DashboardPage,
  ExamCreatePage,
  ExamPage,
  ExamResultPage,
  HistoryPage,
  MistakesPage,
  FlashcardsPage,
  AdminQuestionsPage,
} from "@/pages";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },
          {
            path: "/exam/create",
            element: <ExamCreatePage />,
          },
          {
            path: "/exam/:id",
            element: <ExamPage />,
          },
          {
            path: "/exam/:id/result",
            element: <ExamResultPage />,
          },
          {
            path: "/history",
            element: <HistoryPage />,
          },
          {
            path: "/mistakes",
            element: <MistakesPage />,
          },
          {
            path: "/flashcards",
            element: <FlashcardsPage />,
          },
        ],
      },
    ],
  },
  {
    element: <AdminRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/admin/questions",
            element: <AdminQuestionsPage />,
          },
        ],
      },
    ],
  },
]);
