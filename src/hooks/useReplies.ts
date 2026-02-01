import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { toast } from "@/hooks/use-toast";
import { ERROR_MESSAGES, REPLIES_PER_PAGE } from "@/lib/constants";
import type { ReplyWithUser } from "@/types/database";

export function useReplies(messageId: string, page: number = 1) {
  return useQuery({
    queryKey: ["replies", messageId, page],
    queryFn: async () => {
      const from = (page - 1) * REPLIES_PER_PAGE;
      const to = from + REPLIES_PER_PAGE - 1;

      const { data, error, count } = await supabase
        .from("replies")
        .select(
          `
          *,
          profiles (id, username, avatar_url)
        `,
          { count: "exact" },
        )
        .eq("message_id", messageId)
        .order("created_at", { ascending: true })
        .range(from, to);

      if (error) throw error;

      return {
        replies: data as ReplyWithUser[],
        totalCount: count || 0,
        totalPages: Math.ceil((count || 0) / REPLIES_PER_PAGE),
      };
    },
    enabled: !!messageId,
  });
}

export function useCreateReply() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      messageId,
      content,
    }: {
      messageId: string;
      content: string;
    }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error(ERROR_MESSAGES.UNAUTHORIZED);

      const { error } = await supabase
        .from("replies")
        .insert({ message_id: messageId, user_id: user.id, content });

      if (error) throw error;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["replies", variables.messageId],
      });
      toast({
        title: "回复成功",
        description: "您的回复已发布",
      });
    },
    onError: () => {
      toast({
        title: "回复失败",
        description: ERROR_MESSAGES.NETWORK_ERROR,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteReply() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (replyId: string) => {
      const { error } = await supabase
        .from("replies")
        .delete()
        .eq("id", replyId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["replies"] });
      toast({
        title: "删除成功",
        description: "回复已删除",
      });
    },
    onError: () => {
      toast({
        title: "删除失败",
        description: ERROR_MESSAGES.NETWORK_ERROR,
        variant: "destructive",
      });
    },
  });
}
