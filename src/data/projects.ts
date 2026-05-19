export interface Project {
  name: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
}

export const projects: Project[] = [
  {
    name: 'TaskFlow',
    description: '一个协作式任务管理面板，支持拖拽排序、实时同步和团队协作，帮助团队高效管理项目进度。',
    tags: ['React', 'TypeScript', 'Node.js', 'WebSocket'],
    link: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
  },
  {
    name: 'ArtGallery',
    description: '在线艺术画廊，使用响应式网格布局展示作品，支持分类筛选和深色模式切换。',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600&h=400&fit=crop',
  },
  {
    name: 'WeatherNow',
    description: '实时天气预报应用，集成地理定位和天气 API，以优雅的动画展示天气数据。',
    tags: ['React', 'TypeScript', 'API', 'Vite'],
    link: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
  },
  {
    name: 'CodeSnap',
    description: '代码片段分享工具，支持语法高亮、一键复制和多主题切换，方便开发者分享代码。',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
  },
];
