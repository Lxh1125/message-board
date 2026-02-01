import { useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "@/hooks/useAuth";
import { useDeleteMessage } from "@/hooks/useMessages";
import { useReplies, useCreateReply, useDeleteReply } from "@/hooks/useReplies";
import { useProfile } from "@/hooks/useAuth";
import { formatRelativeTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  MoreHorizontal,
  Reply,
  Trash2,
  Edit,
  Send,
  Clock,
  Shield,
  Loader2,
  CornerDownRight,
} from "lucide-react";
import type { MessageWithUser } from "@/types/database";

interface MessageCardProps {
  message: MessageWithUser;
  onUpdate?: () => void;
}

export default function MessageCard({ message }: MessageCardProps) {
  const { data: user } = useUser();
  const { data: profile } = useProfile();
  const deleteMessage = useDeleteMessage();
  const createReply = useCreateReply();
  const deleteReply = useDeleteReply();
  const { data: repliesData, isLoading: repliesLoading } = useReplies(
    message.id,
  );

  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editContent, setEditContent] = useState(message.content);

  const isOwner = user?.id === message.user_id;
  const isAdmin = profile?.role === "admin";

  const handleReply = async () => {
    if (!replyContent.trim()) return;
    await createReply.mutateAsync({
      messageId: message.id,
      content: replyContent,
    });
    setReplyContent("");
    setShowReplyInput(false);
  };

  const handleDelete = async () => {
    if (confirm("确定要删除这条留言吗？")) {
      await deleteMessage.mutateAsync(message.id);
    }
  };

  const handleEdit = async () => {
    if (!editContent.trim()) return;
    setShowEditDialog(false);
  };

  const handleDeleteReply = async (replyId: string) => {
    if (confirm("确定要删除这条回复吗？")) {
      await deleteReply.mutateAsync(replyId);
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-0 shadow-md bg-gradient-to-br from-card to-muted/20">
      <CardContent className="pt-5">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <Avatar className="h-12 w-12 ring-2 ring-primary/10">
              <AvatarImage src={message.profiles.avatar_url || undefined} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {message.profiles.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-foreground">
                  {message.profiles.username}
                </span>
                {message.profiles.role === "admin" && (
                  <span className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                    <Shield className="h-3 w-3" />
                    管理员
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{formatRelativeTime(message.created_at)}</span>
              </div>
            </div>

            <div
              className="message-content p-4 bg-background/50 rounded-lg border border-border/50"
              dangerouslySetInnerHTML={{ __html: message.content }}
            />

            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowReplyInput(!showReplyInput)}
                className="hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
              >
                <Reply className="mr-1.5 h-4 w-4" />
                回复
              </Button>

              {(isOwner || isAdmin) && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    {isOwner && (
                      <DropdownMenuItem
                        onClick={() => setShowEditDialog(true)}
                        className="flex items-center gap-2"
                      >
                        <Edit className="h-4 w-4" />
                        编辑
                      </DropdownMenuItem>
                    )}
                    {(isOwner || isAdmin) && (
                      <DropdownMenuItem
                        onClick={handleDelete}
                        className="flex items-center gap-2 text-red-600 focus:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                        删除
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            {showReplyInput && (
              <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-dashed animate-fade-in">
                <Textarea
                  placeholder="写下您的回复..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  className="min-h-[100px] resize-none bg-background"
                />
                <div className="flex justify-end gap-2 mt-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setShowReplyInput(false);
                      setReplyContent("");
                    }}
                  >
                    取消
                  </Button>
                  <Button
                    onClick={handleReply}
                    disabled={createReply.isPending || !replyContent.trim()}
                    size="sm"
                  >
                    {createReply.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-1" />
                    ) : (
                      <Send className="h-4 w-4 mr-1" />
                    )}
                    发布回复
                  </Button>
                </div>
              </div>
            )}

            {repliesData && repliesData.replies.length > 0 && (
              <div className="mt-6 space-y-3 border-l-2 border-muted pl-4 ml-2">
                <div className="text-sm font-medium text-muted-foreground">
                  回复 ({repliesData.totalCount})
                </div>
                {repliesData.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="flex gap-3 p-3 bg-muted/20 rounded-lg"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={reply.profiles.avatar_url || undefined}
                      />
                      <AvatarFallback className="text-xs">
                        {reply.profiles.username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">
                          {reply.profiles.username}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatRelativeTime(reply.created_at)}
                        </span>
                        {(user?.id === reply.user_id || isAdmin) && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 ml-auto"
                            onClick={() => handleDeleteReply(reply.id)}
                          >
                            <Trash2 className="h-3 w-3 text-muted-foreground hover:text-red-500" />
                          </Button>
                        )}
                      </div>
                      <p className="text-sm text-foreground break-words">
                        {reply.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>

      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5" />
              编辑留言
            </DialogTitle>
          </DialogHeader>
          <Textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="min-h-[200px] resize-none"
            placeholder="编辑您的留言内容..."
          />
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              取消
            </Button>
            <Button onClick={handleEdit} disabled={!editContent.trim()}>
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
