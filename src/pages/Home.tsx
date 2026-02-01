import { useState } from 'react';
import { useMessages } from '@/hooks/useMessages';
import MessageEditor from '@/components/MessageEditor';
import MessageCard from '@/components/MessageCard';
import { Button } from '@/components/ui/button';
import { Loader2, MessageSquarePlus, Clock, AlertCircle } from 'lucide-react';
import type { MessageWithUser } from '@/types/database';

export default function Home() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useMessages(page);

  return (
    <div className='space-y-8 fade-in'>
      <div className='text-center space-y-3 py-6'>
        <h1 className='text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent'>留言板</h1>
        <p className='text-muted-foreground text-lg'>分享您的想法和见解，与社区互动交流</p>
      </div>

      <MessageEditor onSuccess={() => setPage(1)} />

      {isLoading ? (
        <div className='flex flex-col items-center justify-center py-16 space-y-4'>
          <div className='relative'>
            <Loader2 className='h-12 w-12 animate-spin text-primary' />
            <div className='absolute inset-0 h-12 w-12 animate-ping opacity-20 bg-primary rounded-full'></div>
          </div>
          <p className='text-muted-foreground animate-pulse-soft'>加载中...</p>
        </div>
      ) : error ? (
        <div className='flex flex-col items-center justify-center py-16 space-y-4 p-6 bg-destructive/5 rounded-xl border border-destructive/20'>
          <AlertCircle className='h-12 w-12 text-destructive' />
          <p className='text-destructive font-medium'>加载留言失败</p>
          <p className='text-muted-foreground text-sm'>请刷新页面重试或稍后再试</p>
          <Button variant='outline' onClick={() => window.location.reload()} className='mt-2'>刷新页面</Button>
        </div>
      ) : data?.messages.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-16 space-y-4 bg-muted/30 rounded-xl border-2 border-dashed border-muted-foreground/20'>
          <div className='h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center'>
            <MessageSquarePlus className='h-10 w-10 text-primary' />
          </div>
          <h3 className='text-xl font-semibold'>暂无留言</h3>
          <p className='text-muted-foreground text-center max-w-sm'>成为第一个发布留言的人，与社区分享您的想法！</p>
        </div>
      ) : (
        <>
          <div className='space-y-4'>
            {data?.messages.map((message: MessageWithUser, index: number) => (
              <div key={message.id} className='slide-up' style={{ animationDelay: index * 0.05 + 's' }}>
                <MessageCard message={message} />
              </div>
            ))}
          </div>

          {data && data.totalPages > 1 && (
            <div className='flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 p-4 bg-muted/30 rounded-lg'>
              <Button variant='outline' onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className='w-full sm:w-auto'>
                <Clock className='mr-2 h-4 w-4' />上一页
              </Button>
              <span className='flex items-center px-4 py-2 bg-background rounded-md shadow-sm text-sm font-medium'>
                {page} <span className='mx-2 text-muted-foreground'>/</span> {data.totalPages}
              </span>
              <Button variant='outline' onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))} disabled={page === data.totalPages} className='w-full sm:w-auto'>
                下一页<Clock className='ml-2 h-4 w-4' />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}