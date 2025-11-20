import { useMemo } from 'react';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/contexts/SidebarContext';
import { MENU_SECTIONS } from '@/config/constants';
import { mockCreators } from '@/data/mockData';
import type { MenuItem } from '@/types';

export function Sidebar({ className }: { className?: string }) {
  const { isOpen, isMini } = useSidebar();

  const renderMenuItem = (item: MenuItem) => {
    const Icon = Icons[item.icon as keyof typeof Icons];
    return (
      <button 
        key={item.label}
        className={cn(
          'flex items-center w-full rounded-lg hover:bg-gray-100 transition-colors',
          isMini ? 'justify-center p-2' : 'p-3'
        )}
        title={isMini ? item.label : undefined}
      >
        <Icon className={cn('w-5 h-5', !isMini && 'mr-3')} />
        {!isMini && <span className="text-sm">{item.label}</span>}
      </button>
    );
  };

  const renderSubscription = (subscription: typeof mockCreators[0]) => (
    <button
      key={subscription.id}
      className={cn(
        'flex items-center w-full rounded-lg hover:bg-gray-100 transition-colors',
        isMini ? 'justify-center p-2' : 'p-3'
      )}
      title={isMini ? subscription.name : undefined}
    >
      <div className="relative">
        <img
          src={subscription.avatar}
          alt={subscription.name}
          className="w-6 h-6 rounded-full object-cover"
        />
        {subscription.isLive && (
          <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full" />
        )}
      </div>
      {!isMini && (
        <span className="text-sm ml-3 truncate">{subscription.name}</span>
      )}
    </button>
  );

  const memoizedSections = useMemo(() => (
    MENU_SECTIONS.map((section, index) => (
      <div key={section.title || index} className="mb-2">
        {!isMini && section.title && (
          <h3 className="px-3 py-2 text-sm font-medium text-gray-500">
            {section.title}
          </h3>
        )}
        <div className="space-y-1">
          {section.items.map(renderMenuItem)}
        </div>
        {index < MENU_SECTIONS.length - 1 && !isMini && (
          <div className="my-2 border-t border-gray-200" />
        )}
      </div>
    ))
  ), [isMini]);

  return (
    <>
      {isOpen && !isMini && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => useSidebar().toggle()}
        />
      )}
      
      <aside
        className={cn(
          'fixed md:sticky top-16 z-40',
          'h-[calc(100vh-64px)] overflow-y-auto',
          'bg-white border-r transition-all duration-300 ease-in-out',
          'md:translate-x-0',
          isMini ? 'w-16' : 'w-64',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          className
        )}
      >
        <nav className="p-2">
          {memoizedSections}

          <div className="mb-2">
            {!isMini && (
              <div className="px-3 py-2 flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-500">
                  Subscriptions
                </h3>
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  {mockCreators.length}
                </button>
              </div>
            )}
            <div className="space-y-1">
              {mockCreators.map(renderSubscription)}
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}