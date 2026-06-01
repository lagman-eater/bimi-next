import { getRequestConfig } from 'next-intl/server';
import { getDictionary } from '../app/[lang]/dictionaries';
import type { Messages } from '../app/[lang]/types'; // If you added types.ts; optional

export default getRequestConfig(async ({ locale }) => ({
  messages: await getDictionary(locale as 'en' | 'ru' | 'kg') as Messages, // Cast to fix type if needed
  locale, // ✅ Add this: Required by RequestConfig type
}));