export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  detailedDescription: string;
  whatWeDo: string[];
  whatWeDontDo: string[];
  includes: string[];
  prices: {
    label: string;
    value: string;
    description?: string;
  }[];
  pricingSmallPrint?: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  categories: string[];
  date: string;
  image?: string;
  relatedService?: string;
}
