import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  useUser,
  useProfile,
  useUpdateProfile,
  useSignOut,
} from '@/hooks/useAuth';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Upload, User, Mail, Camera, Save, LogOut, Settings } from 'lucide-react';

export default function Profile() {
  const { data: user } = useUser();
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();
  const signOut = useSignOut();
  const navigate = useNavigate();

  const [username, setUsername] = useState(profile?.username || '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '');

  if (isLoading) {
    return (
      <div className='flex flex-col items-center justify-center py-16 space-y-4'>
        <Loader2 className='h-12 w-12 animate-spin text-primary' />
        <p className='text-muted-foreground animate-pulse-soft'>加载中...</p>
      </div>
    );
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile.mutateAsync({
      username,
      avatar_url: avatarUrl || undefined,
    });
  };

  const handleSignOut = async () => {
    await signOut.mutateAsync();
    navigate('/');
  };

  return (
    <div className='max-w-2xl mx-auto space-y-6'>
      <Card className='slide-up'>
        <CardHeader className='text-center pb-2'>
          <div className='relative mx-auto mb-4'>
            <Avatar className='h-28 w-28 ring-4 ring-primary/20'>
              <AvatarImage src={profile?.avatar_url || undefined} />
              <AvatarFallback className='text-3xl bg-primary/10 text-primary'>
                {profile?.username?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className='absolute bottom-0 right-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg'>
              <Camera className='h-4 w-4' />
            </div>
          </div>
          <CardTitle className='text-2xl font-bold'>{profile?.username || '用户'}</CardTitle>
          <CardDescription className='flex items-center justify-center gap-1'>
            <Mail className='h-3 w-3' />
            {user.email}
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='username' className='text-sm font-medium flex items-center gap-2'>
                <User className='h-4 w-4' />
                用户名
              </Label>
              <Input
                id='username'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder='请输入用户名'
                className='h-11'
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='avatar' className='text-sm font-medium flex items-center gap-2'>
                <Upload className='h-4 w-4' />
                头像链接
              </Label>
              <Input
                id='avatar'
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder='输入头像图片链接'
                className='h-11'
              />
            </div>
            <div className='flex flex-col sm:flex-row gap-3 pt-2'>
              <Button type='submit' disabled={updateProfile.isPending} className='flex-1 h-11'>
                {updateProfile.isPending ? (
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                ) : (
                  <Save className='mr-2 h-4 w-4' />
                )}
                保存修改
              </Button>
              <Button
                type='button'
                variant='outline'
                onClick={handleSignOut}
                disabled={signOut.isPending}
                className='flex-1 h-11 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200'
              >
                {signOut.isPending ? (
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                ) : (
                  <LogOut className='mr-2 h-4 w-4' />
                )}
                退出登录
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className='slide-up' style={{ animationDelay: '0.1s' }}>
        <CardHeader>
          <CardTitle className='flex items-center gap-2 text-lg'>
            <Settings className='h-5 w-5' />
            账户信息
          </CardTitle>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div className='flex justify-between items-center py-2 border-b'>
            <span className='text-muted-foreground'>用户ID</span>
            <span className='font-mono text-sm'>{user.id.slice(0, 8)}...</span>
          </div>
          <div className='flex justify-between items-center py-2 border-b'>
            <span className='text-muted-foreground'>注册时间</span>
            <span className='text-sm'>{new Date(user.created_at).toLocaleDateString('zh-CN')}</span>
          </div>
          <div className='flex justify-between items-center py-2'>
            <span className='text-muted-foreground'>最后登录</span>
            <span className='text-sm'>{new Date(user.last_sign_in_at || Date.now()).toLocaleDateString('zh-CN')}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
