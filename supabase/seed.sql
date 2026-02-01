-- 添加管理员账号示例
-- 注意：需要先在 Supabase Auth 中创建用户

-- 假设用户ID为 '12345678-1234-1234-1234-123456789012'
-- 将该用户设为管理员
/*
INSERT INTO public.profiles (id, username, role)
VALUES
  ('12345678-1234-1234-1234-123456789012', '管理员', 'admin')
ON CONFLICT (id) DO UPDATE
  SET role = 'admin';
*/
