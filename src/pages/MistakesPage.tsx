import { Card } from "@/components/ui/Card";

export function MistakesPage() {
  return (
    <div>
      <h1 className="text-2xl font-marker text-comic-gray-800 mb-4">错题本</h1>
      <Card className="p-6">
        <p className="text-comic-gray-600 text-center py-8">暂无错题记录</p>
      </Card>
    </div>
  );
}
