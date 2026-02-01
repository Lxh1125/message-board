export const RATE_LIMIT_WINDOW = 60 * 1000; // 1分钟
export const RATE_LIMIT_MAX_REQUESTS = 5; // 每分钟最多5条留言
export const MESSAGES_PER_PAGE = 10;
export const REPLIES_PER_PAGE = 5;

export const PAGE_TITLE = {
  HOME: "留言板",
  LOGIN: "登录",
  REGISTER: "注册",
  PROFILE: "个人中心",
  ADMIN: "管理后台",
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: "网络错误，请稍后重试",
  UNAUTHORIZED: "请先登录",
  FORBIDDEN: "您没有权限执行此操作",
  NOT_FOUND: "内容不存在",
  RATE_LIMITED: "操作过于频繁，请稍后再试",
  UNKNOWN_ERROR: "发生未知错误",
};
