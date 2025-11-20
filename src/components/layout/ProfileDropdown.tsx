import { User, Settings, LayoutDashboard, Upload, LogOut } from 'lucide-react';

interface MenuItem {
  icon: any;
  label: string;
  href: string;
}

const menuItems: MenuItem[] = [
  { icon: User, label: 'Account', href: '/channel' },
  { icon: Upload, label: 'Store', href: '/Store' },
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: LayoutDashboard, label: 'Directory', href: '/Directory' },
  { icon: Settings, label: 'Settings', href: '/settings' },
  { icon: Settings, label: 'support', href: '/help' },
  { icon: LogOut, label: 'Sign Out', href: '/logout' },
];

export function ProfileDropdown() {
  return (
    <div className="py-1">
      <div className="px-4 py-3 border-b">
        <p className="text-sm font-medium text-gray-900">John Doe</p>
        <p className="text-sm text-gray-500">john.doe@example.com</p>
      </div>

      <div className="py-1">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            <item.icon className="w-4 h-4 mr-3" />
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
