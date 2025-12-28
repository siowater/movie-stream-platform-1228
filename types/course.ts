import { Section } from './section';

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  instructor: string;
  sections: Section[];
  createdAt?: string;
  updatedAt?: string;
}

