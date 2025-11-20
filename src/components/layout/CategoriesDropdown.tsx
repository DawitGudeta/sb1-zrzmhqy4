import { ChevronDown, Music2, Gamepad2, Radio, Laugh, GraduationCap, Trophy, Film, Newspaper, Cpu } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Category {
  name: string;
  icon: any;
  subcategories: string[];
}

const categories: Category[] = [
  {
    name: 'Music',
    icon: Music2,
    subcategories: ['Pop', 'Rock', 'Hip Hop', 'Jazz', 'Classical', 'Electronic']
  },
  {
    name: 'Gaming',
    icon: Gamepad2,
    subcategories: ['Action', 'RPG', 'Strategy', 'Sports', 'Adventure', 'Simulation']
  },
  {
    name: 'Entertainment',
    icon: Film,
    subcategories: ['Movies', 'TV Shows', 'Animation', 'Comedy', 'Drama', 'Reality']
  },
  {
    name: 'Education',
    icon: GraduationCap,
    subcategories: ['Science', 'Mathematics', 'History', 'Language', 'Technology', 'Arts']
  },
  {
    name: 'Sports',
    icon: Trophy,
    subcategories: ['Football', 'Basketball', 'Tennis', 'Cricket', 'Swimming', 'Athletics']
  },
  {
    name: 'Technology',
    icon: Cpu,
    subcategories: ['Programming', 'AI', 'Gadgets', 'Cybersecurity', 'Web Dev', 'Mobile']
  }
];

export function CategoriesDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
      >
        All
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5">
          <div className="flex">
            {/* Main categories */}
            <div className="w-48 py-2 border-r">
              {categories.map((category) => (
                <button
                  key={category.name}
                  className="flex items-center w-full gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onMouseEnter={() => setActiveCategory(category)}
                >
                  <category.icon className="w-4 h-4" />
                  {category.name}
                </button>
              ))}
            </div>

            {/* Subcategories */}
            {activeCategory && (
              <div className="w-48 py-2">
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
                  {activeCategory.name}
                </div>
                {activeCategory.subcategories.map((subcategory) => (
                  <button
                    key={subcategory}
                    className="w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-100"
                  >
                    {subcategory}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}