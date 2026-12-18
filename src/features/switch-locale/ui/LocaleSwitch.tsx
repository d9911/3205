import { localeStore, LOCALES, useLocale, useT } from '@/shared/i18n';
import { Segmented } from '@/shared/ui';

const OPTIONS = LOCALES.map((l) => ({ value: l, label: l.toUpperCase() }));

export function LocaleSwitch() {
  const t = useT();
  return <Segmented label={t('locale.label')} value={useLocale()} options={OPTIONS} onChange={localeStore.set} />;
}
