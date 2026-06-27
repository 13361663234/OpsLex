export function getOpsLexHomePath(locale: string) {
  return locale === 'en' ? '/app' : `/${locale}/app`;
}
