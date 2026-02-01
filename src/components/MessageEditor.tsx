import { useState, useEffect } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Send, Sparkles, Loader2 } from "lucide-react";
import { useCreateMessage } from "@/hooks/useMessages";
import { RATE_LIMIT_WINDOW } from "@/lib/constants";

interface MessageEditorProps {
  onSuccess?: () => void;
}

export default function MessageEditor({ onSuccess }: MessageEditorProps) {
  const [content, setContent] = useState("");
  const [isLimited, setIsLimited] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const createMessage = useCreateMessage();

  useEffect(() => {
    if (!isLimited || remainingTime <= 0) return;

    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          setIsLimited(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isLimited, remainingTime]);

  const handleSubmit = async () => {
    if (!content.trim()) return;

    const lastPost = localStorage.getItem("lastPostTime");
    const now = Date.now();

    if (lastPost) {
      const timeSinceLastPost = now - parseInt(lastPost);
      if (timeSinceLastPost < RATE_LIMIT_WINDOW) {
        const remaining = Math.ceil(
          (RATE_LIMIT_WINDOW - timeSinceLastPost) / 1000,
        );
        setRemainingTime(remaining);
        setIsLimited(true);
        return;
      }
    }

    try {
      await createMessage.mutateAsync(content);
      setContent("");
      localStorage.setItem("lastPostTime", now.toString());
      onSuccess?.();
    } catch (error) {
      console.error("Failed to post message:", error);
    }
  };

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["blockquote", "code-block"],
      ["link", "image"],
      ["clean"],
    ],
  };

  return (
    <div className="space-y-4 slide-up">
      {isLimited && (
        <Alert variant="destructive" className="animate-fade-in">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex items-center gap-2">
            <span>操作过于频繁，请</span>
            <span className="font-bold text-lg">{remainingTime}</span>
            <span>秒后再试</span>
          </AlertDescription>
        </Alert>
      )}

      <div className="bg-card rounded-lg shadow-md overflow-hidden border border-border">
        <div className="bg-muted/50 px-4 py-2 border-b flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-muted-foreground">
            富文本编辑器
          </span>
        </div>
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          placeholder="写下您的留言...支持格式化、图片和链接"
          modules={modules}
          className="bg-card"
        />
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handleSubmit}
          disabled={createMessage.isPending || !content.trim()}
          className="min-w-[120px] shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
        >
          {createMessage.isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Send className="mr-2 h-4 w-4" />
          )}
          发布留言
        </Button>
      </div>
    </div>
  );
}
