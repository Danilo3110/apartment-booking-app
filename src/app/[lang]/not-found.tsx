import { lang } from 'next/root-params';
import ButtonLink from '@/components/ButtonLink';
import NotFoundMessage from '@/components/NotFoundMessage';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

// 404 for addresses under /sr and /en. not-found gets no props, so the language comes from
// next/root-params, which reads [lang] from the URL.
export default async function NotFound() {
  const value = await lang();
  const locale = value && hasLocale(value) ? value : 'sr';
  const { notFound } = getDictionary(locale);

  return (
    <>
      <title>{`${notFound.title} · Apartman Breza`}</title>
      <NotFoundMessage homeHref={`/${locale}`} title={notFound.title} text={notFound.text}>
        <ButtonLink href={`/${locale}`} variant="primary">
          {notFound.home}
        </ButtonLink>
        <ButtonLink href={`/${locale}#inquiry`}>{notFound.inquiry}</ButtonLink>
      </NotFoundMessage>
    </>
  );
}
