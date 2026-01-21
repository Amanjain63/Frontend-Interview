export type BlogType = {
  id: string;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
};
// Form input (ID backend banayega)
export type CreateBlogInput = Omit<BlogType, "id">