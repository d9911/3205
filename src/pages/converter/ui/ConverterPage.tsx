import { browserBaseCurrency, RateGate } from '@/entities/rate';
import { ConvertForm } from '@/features/convert-currency';
import { useT } from '@/shared/i18n';

export function ConverterPage() {
  const t = useT();
  return (
    <section className='page'>
      <h1>{t('converter.title')}</h1>
      <p className='lead'>{t('converter.lead')}</p>
      <div className='card'>
        <RateGate>{(rate) => <ConvertForm rate={rate} base={browserBaseCurrency} />}</RateGate>
      </div>
    </section>
  );
}
