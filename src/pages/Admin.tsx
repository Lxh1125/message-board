import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser, useProfile } from "@/hooks/useAuth";
import { useMessages, useDeleteMessage } from "@/hooks/useMessages";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2, Trash2, Search } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import type { MessageWithUser } from "@/types/database";

export default function Admin() {
  const { data: user } = useUser();
  const { data: profile } = useProfile();
  const navigate = useNavigate();
  useUser();

  if (!user) {
    navigate("/login");
    return null;
  }

  if (profile?.role !== "admin") {
    navigate("/");
    return null;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">管理后台</h1>
      <AdminDashboard />
    </div>
  );
}

function AdminDashboard() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading, error } = useMessages(page);
  const deleteMessage = useDeleteMessage();

  const filteredMessages =
    data?.messages.filter(
      (msg: MessageWithUser) =>
        msg.profiles.username
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        msg.content.toLowerCase().includes(searchTerm.toLowerCase()),
    ) || [];

  const handleDelete = async (id: string) => {
    if (confirm("确定要删除这条留言吗？")) {
      await deleteMessage.mutateAsync(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="搜索留言..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : error ? (
        <div className="text-center py-8 text-red-500">
          加载失败，请刷新重试
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">暂无留言</div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((message: MessageWithUser) => (
            <Card key={message.id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold">
                        {message.profiles.username}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {formatRelativeTime(message.created_at)}
                      </span>
                    </div>
                    <div
                      className="prose prose-sm max-w-none dark:prose-invert"
                      dangerouslySetInnerHTML={{ __html: message.content }}
                    />
                  </div>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => handleDelete(message.id)}
                    disabled={deleteMessage.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {data && data.totalPages > 1 && (
            <div className="flex justify-center gap-2">
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                上一页
              </Button>
              <span className="flex items-center px-4">
                {page} / {data.totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                disabled={page === data.totalPages}
              >
                下一页
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
