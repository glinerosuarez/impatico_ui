export interface Voice {
  id: string;
  name: string;
  followers: number;
  avatar: string;
  bio?: string;
  school?: string;
  certifications?: string[];
  founded?: string;
  annualRevenue?: string;
  joinedDate?: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  avatar: string;
  members: number;
  createdDate: string;
  bannerImage?: string;
}

export interface Post {
  id: string;
  author: Voice;
  group?: Group;
  date: string;
  content: string;
  images?: string[];
  esgTags: ("environment" | "social" | "governance")[];
  likes: number;
  comments: Comment[];
  shares: number;
}

export interface Comment {
  id: string;
  author: Voice;
  content: string;
  likes: number;
  replies: number;
  date: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  ticker?: string;
  stockPrice?: string;
  industry: string;
  headquarters: string;
  founded: string;
  annualRevenue: string;
  employees: string;
  type: string;
  size: string;
  mission: string;
  bannerImage: string;
  esgStatement?: string;
  transparencyScore?: number;
  averageRating?: number;
  reviewCount?: number;
}

export interface Review {
  id: string;
  rating: number;
  text: string;
  author: string;
  date: string;
  topics: ("environment" | "social" | "governance")[];
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  image?: string;
}

export interface Executive {
  name: string;
  title: string;
  age: number;
  image: string;
}
