const topics = [
  'All',
  'Fashion',
  'Fruits',
  'Gadgets',
  'Clothes',
  'Accessaries',
  'Machine',
  'Foods',
  'Drinks',
  'Electronics',
];

export function TopicBar() {
  return (
    <div className="flex items-center gap-2 p-4 overflow-x-auto">
      {topics.map((topic) => (
        <button
          key={topic}
          className="px-4 py-1.5 text-sm font-medium text-gray-900 bg-gray-100 rounded-full hover:bg-gray-200 whitespace-nowrap"
        >
          {topic}
        </button>
      ))}
    </div>
  );
}
