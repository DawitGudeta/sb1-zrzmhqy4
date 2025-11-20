export interface Creator {
  id: string;
  name: string;
  avatar: string;
  followers: string;
  verified?: boolean;
  isLive?: boolean;
}

export interface Video {
  id: string;
  title: string;
  creator: Creator;
  thumbnail: string;
  views: string;
  duration: string;
  likes: string;
  comments: string;
}

export interface MenuItem {
  icon: string;
  label: string;
  path: string;
}

export interface MenuSection {
  title?: string;
  items: MenuItem[];
}