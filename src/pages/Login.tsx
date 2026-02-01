import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useUser } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, Mail, Lock, ArrowRight, MessageSquare } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  useUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      toast({
        title: '登录成功',
        description: '欢迎回来！',
      });
      navigate('/');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : '登录失败';
      toast({
        title: '登录失败',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-[80vh] flex items-center justify-center p-4'>
      <Card className='w-full max-w-md slide-up'>
        <CardHeader className='text-center space-y-2'>
          <div className='mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2'>
            <MessageSquare className='h-8 w-8 text-primary' />
          </div>
          <CardTitle className='text-3xl font-bold'>欢迎回来</CardTitle>
          <CardDescription className='text-base'>登录您的账号，继续分享想法</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className='space-y-5'>
            <div className='space-y-2'>
              <Label htmlFor='email' className='text-sm font-medium'>邮箱地址</Label>
              <div className='relative'>
                <Mail className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
                <Input
                  id='email'
                  type='email'
                  placeholder='your@email.com'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='pl-10 h-11'
                  required
                />
              </div>
            </div>
            <div className='space-y-2'>
              <Label htmlFor='password' className='text-sm font-medium'>密码</Label>
              <div className='relative'>
                <Lock className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
                <Input
                  id='password'
                  type='password'
                  placeholder='请输入密码'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='pl-10 h-11'
                  required
                />
              </div>
            </div>
            <Button type='submit' className='w-full h-11 text-base font-medium' disabled={loading}>
              {loading ? (
                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
              ) : (
                <>
                  登录
                  <ArrowRight className='ml-2 h-4 w-4' />
                </>
              )}
            </Button>
          </form>
          <p className='mt-6 text-center text-sm text-muted-foreground'>
            还没有账号？
            <Link to='/register' className='text-primary font-medium hover:underline ml-1'>
              立即注册
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
