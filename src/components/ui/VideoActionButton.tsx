import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoActionButtonProps {
  icon: LucideIcon;
  label: string;
  count?: string;
  onClick?: () => void;
  className?: string;
}

export function VideoActionButton({ 
  icon: Icon, 
  label, 
  count, 
  onClick,
  className 
}: VideoActionButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors",
        className
      )}
    >
      <Icon className="w-4 h-4" />
      {count ? count : label}
    </button>
  );
}