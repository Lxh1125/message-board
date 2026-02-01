import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { toast } from "@/hooks/use-toast";
import { ERROR_MESSAGES, MESSAGES_PER_PAGE } from "@/lib/constants";
import type { MessageWithUser } from "@/types/database";

export function useMessages(page: number = 1) {
  return useQuery({
    queryKey: ["messages", page],
    queryFn: async () => {
      const from = (page - 1) * MESSAGES_PER_PAGE;
      const to = from + MESSAGES_PER_PAGE - 1;

      const { data, error, count } = await supabase
        .from("messages")
        .select(
          `
          *,
          profiles (id, username, avatar_url, role)
        `,
          { count: "exact" },
        )
        .order("created_at", { ascending: false })
        .range(from, to);

      if (error) throw error;

      return {
        messages: data as MessageWithUser[],
        totalCount: count || 0,
        totalPages: Math.ceil((count || 0) / MESSAGES_PER_PAGE),
      };
    },
  });
}

export function useCreateMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error(ERROR_MESSAGES.UNAUTHORIZED);

      const { error } = await supabase
        .from("messages")
        .insert({ user_id: user.id, content });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      toast({
        title: "发布成功",
        description: "您的留言已发布",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "发布失败",
        description:
          error.message === ERROR_MESSAGES.RATE_LIMITED
            ? ERROR_MESSAGES.RATE_LIMITED
            : ERROR_MESSAGES.NETWORK_ERROR,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, content }: { id: string; content: string }) => {
      const { error } = await supabase
        .from("messages")
        .update({ content, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      toast({
        title: "修改成功",
        description: "留言已更新",
      });
    },
    onError: () => {
      toast({
        title: "修改失败",
        description: ERROR_MESSAGES.NETWORK_ERROR,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("messages").delete().eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      toast({
        title: "删除成功",
        description: "留言已删除",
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
