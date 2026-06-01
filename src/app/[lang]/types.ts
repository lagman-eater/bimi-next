export type TranslationKey = "en" | "ru" | "kg";

// Infer from your JSON structure (adjust based on actual keys)
export interface Messages {
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  "meta-home": {
    title: string;
    description: string;
    keywords: string;
  };
  Header: {
    HeaderTitle1: string;
    HeaderTitle2: string;
    HeaderList: {
      // Add your actual structure
      ListTitle1: string;
      // ...
    };
  };
  Footer: {
    // Add Footer keys
    Item1: {
      Title1: string;
      // ...
    };
  };
  // Add other namespaces (HRC, etc.)
}
