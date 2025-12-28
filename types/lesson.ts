export interface Lesson {
  id: string;
  sectionId: string;
  title: string;
  description?: string;
  youtubeVideoId: string;
  duration?: number;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

