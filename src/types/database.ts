export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "user" | "admin";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          avatar_url: string | null;
          role: UserRole;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          avatar_url?: string | null;
          role?: UserRole;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          avatar_url?: string | null;
          role?: UserRole;
          created_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          user_id: string;
          content: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          content: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          content?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      replies: {
        Row: {
          id: string;
          message_id: string;
          user_id: string;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          message_id: string;
          user_id: string;
          content: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          message_id?: string;
          user_id?: string;
          content?: string;
          created_at?: string;
        };
      };
      rate_limits: {
        Row: {
          id: string;
          ip_address: string;
          endpoint: string;
          request_count: number;
          reset_at: string;
        };
        Insert: {
          id?: string;
          ip_address: string;
          endpoint: string;
          request_count?: number;
          reset_at?: string;
        };
        Update: {
          id?: string;
          ip_address?: string;
          endpoint?: string;
          request_count?: number;
          reset_at?: string;
        };
      };
    };
  };
}

export interface MessageWithUser {
  id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  profiles: {
    id: string;
    username: string;
    avatar_url: string | null;
    role: "user" | "admin";
  };
}

export interface ReplyWithUser {
  id: string;
  message_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profiles: {
    id: string;
    username: string;
    avatar_url: string | null;
  };
}
