export interface StartupPlan {
  niche: string;
  product: {
    name: string;
    description: string;
    usp: string;
  };
  landing_page: {
    headline: string;
    subheadline: string;
    features: string[];
    cta: string;
  };
  marketing: {
    ads: string[];
    audience: string;
    angles: string[];
  };
  pricing: {
    price: string;
    strategy: string;
    margin: string;
  };
  execution_plan: string[];
}
