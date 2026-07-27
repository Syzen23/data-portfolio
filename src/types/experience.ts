export interface Experience {
  id: string;
  slug: string;
  title: string;
  year: number;
  type: "organisasi" | "program" | "work";
  logo: string;
  images: string[];
  description: string;
}
