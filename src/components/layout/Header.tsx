import { Search, Menu, Bell, Video, User, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Dropdown } from '@/components/ui/Dropdown';
import { ProfileDropdown } from './ProfileDropdown';
import { CategoriesDropdown } from './CategoriesDropdown';
import { useSidebar } from '@/contexts/SidebarContext';
import { APP_NAME } from '@/config/constants';

export function Header() {
  const { toggle } = useSidebar();

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="flex items-center justify-between h-16 px-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggle}>
            <Menu className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">{APP_NAME}</h1>
          <div className="hidden md:block">
            <CategoriesDropdown />
          </div>
        </div>

        <div className="flex items-center max-w-xl flex-1 mx-4">
          <div className="flex items-center w-full">
            <input
              type="search"
              placeholder="Search"
              className="w-full px-4 py-2 text-sm border rounded-l-full focus:outline-none focus:border-blue-500"
            />
            <Button className="px-6 py-2 rounded-r-full">
              <Search className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Video className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="w-5 h-5" />
          </Button>
          <Dropdown
            trigger={
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            }
          >
            <ProfileDropdown />
          </Dropdown>
        </div>
      </div>
    </header>
  );
}