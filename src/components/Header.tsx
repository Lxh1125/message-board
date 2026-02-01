import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  useUser,
  useProfile,
  useSignOut,
} from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  MessageSquare,
  User,
  LogOut,
  Shield,
  Menu,
  X,
} from 'lucide-react';

export default function Header() {
  const { data: user } = useUser();
  const { data: profile } = useProfile();
  const signOut = useSignOut();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut.mutateAsync();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
      <div className='container mx-auto px-4 h-16 flex items-center justify-between max-w-5xl'>
        <Link to='/' className='flex items-center gap-2 text-xl font-bold transition-transform hover:scale-105'>
          <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
            <MessageSquare className='h-5 w-5 text-primary-foreground' />
          </div>
          <span className='bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent hidden sm:block'>留言板</span>
        </Link>

        <nav className='hidden md:flex items-center gap-2'>
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='ghost' className='relative h-10 w-10 rounded-full ring-2 ring-primary/20 hover:ring-primary/40 transition-all'>
                  <Avatar className='h-10 w-10'>
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className='bg-primary/10 text-primary font-semibold'>
                      {profile?.username?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className='w-64 p-2' align='end'>
                <DropdownMenuLabel className='p-3 bg-muted/50 rounded-lg mb-1'>
                  <div className='flex flex-col space-y-2'>
                    <div className='flex items-center gap-2'>
                      <Avatar className='h-10 w-10'>
                        <AvatarImage src={profile?.avatar_url || undefined} />
                        <AvatarFallback>{profile?.username?.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className='text-sm font-semibold'>{profile?.username || '用户'}</p>
                        <p className='text-xs text-muted-foreground'>{user.email}</p>
                      </div>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className='my-2' />
                <DropdownMenuItem asChild>
                  <Link to='/profile' className='cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent'>
                    <User className='h-4 w-4' />
                    个人中心
                  </Link>
                </DropdownMenuItem>
                {profile?.role === 'admin' && (
                  <DropdownMenuItem asChild>
                    <Link to='/admin' className='cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent'>
                      <Shield className='h-4 w-4' />
                      管理后台
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator className='my-2' />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  disabled={signOut.isPending}
                  className='cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md text-red-600 hover:bg-red-50 focus:text-red-600'
                >
                  <LogOut className='h-4 w-4' />
                  {signOut.isPending ? '退出中...' : '退出登录'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className='flex items-center gap-2'>
              <Button variant='ghost' asChild className='hover:bg-primary/10'>
                <Link to='/login'>登录</Link>
              </Button>
              <Button asChild className='shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow'>
                <Link to='/register'>注册</Link>
              </Button>
            </div>
          )}
        </nav>

        <Button
          variant='ghost'
          size='icon'
          className='md:hidden'
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className='md:hidden border-t bg-background animate-slide-up'>
          <nav className='container mx-auto px-4 py-4 space-y-2 max-w-5xl'>
            {user ? (
              <>
                <div className='flex items-center gap-3 p-3 bg-muted/50 rounded-lg mb-2'>
                  <Avatar className='h-10 w-10'>
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback>{profile?.username?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className='font-semibold'>{profile?.username || '用户'}</p>
                    <p className='text-xs text-muted-foreground'>{user.email}</p>
                  </div>
                </div>
                <Link
                  to='/profile'
                  onClick={() => setMobileMenuOpen(false)}
                  className='flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent'
                >
                  <User className='h-4 w-4' />
                  个人中心
                </Link>
                {profile?.role === 'admin' && (
                  <Link
                    to='/admin'
                    onClick={() => setMobileMenuOpen(false)}
                    className='flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent'
                  >
                    <Shield className='h-4 w-4' />
                    管理后台
                  </Link>
                )}
                <button
                  onClick={handleSignOut}
                  disabled={signOut.isPending}
                  className='w-full flex items-center gap-2 px-3 py-2 rounded-md text-red-600 hover:bg-red-50'
                >
                  <LogOut className='h-4 w-4' />
                  {signOut.isPending ? '退出中...' : '退出登录'}
                </button>
              </>
            ) : (
              <div className='flex flex-col gap-2'>
                <Button variant='outline' asChild className='w-full'>
                  <Link to='/login' onClick={() => setMobileMenuOpen(false)}>登录</Link>
                </Button>
                <Button asChild className='w-full shadow-lg'>
                  <Link to='/register' onClick={() => setMobileMenuOpen(false)}>注册</Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
