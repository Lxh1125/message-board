-- 修复 RLS 权限问题 - 允许匿名用户创建 profiles
-- 运行此 SQL 来修复注册问题

-- 1. 修改 profiles 表的插入策略，允许匿名用户创建自己的资料
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
CREATE POLICY "Users can insert their own profile" 
  ON public.profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- 2. 确保 auth.users 表有正确的访问权限
-- 检查当前 RLS 设置
SELECT 
  schemaname, 
  tablename, 
  policyname, 
  cmd, 
  roles 
FROM pg_policies 
WHERE tablename IN ('profiles', 'messages', 'replies');

-- 3. 验证触发器是否存在
SELECT 
  trigger_name, 
  event_manipulation, 
  event_object_table
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';
