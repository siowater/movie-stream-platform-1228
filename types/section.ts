import { Lesson } from './lesson';

export interface Section {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  lessons: Lesson[];
  createdAt?: string;
  updatedAt?: string;
}

