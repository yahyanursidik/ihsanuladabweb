import { locales, type Locale } from './home';

/** Indonesian paths whose English and Arabic versions use another slug. */
const slugs: Record<string, string> = { '/tentang-kami/': '/about/', '/karir-pengabdian/': '/careers/' };

/** Every language version of a page, looked up by its Indonesian path. */
export const pagePaths = (idPath: string): Record<Locale, string> => {
  if (idPath === '/404/') return { id: '/', en: '/en/', ar: '/ar/' };
  const local = slugs[idPath] ?? idPath;
  return { id: idPath, en: `/en${local}`, ar: `/ar${local}` };
};
export const localHref = (idPath: string, locale: Locale) => pagePaths(idPath)[locale];
export const otherLocales = locales.filter((code): code is Exclude<Locale, 'id'> => code !== 'id');
