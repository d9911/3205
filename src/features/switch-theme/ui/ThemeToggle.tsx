import { useT } from '@/shared/i18n';
import { themeStore } from '@/shared/lib';
import { Icon } from '@/shared/ui';

export function ThemeToggle() {
  const t = useT();
  const theme = themeStore.use();
  const label = theme === 'dark' ? t('theme.toLight') : t('theme.toDark');

  return (
    <button type='button' className='icon-button' onClick={() => themeStore.set(theme === 'dark' ? 'light' : 'dark')} aria-label={label} title={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  );
}
