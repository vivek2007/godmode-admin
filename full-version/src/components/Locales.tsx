import { Activity, useEffect, useState } from 'react';

// @third-party
import { IntlProvider, MessageFormatElement } from 'react-intl';

// @project
import { ThemeI18n } from '@/config';
import useConfig from '@/hooks/useConfig';
import { ChildrenProps } from '@/types/root';

// @locales
const loadLocaleData = (locale: ThemeI18n) => {
  switch (locale) {
    case ThemeI18n.FR:
      return import('@/utils/locales/fr.json');
    case ThemeI18n.RO:
      return import('@/utils/locales/ro.json');
    case ThemeI18n.ZH:
      return import('@/utils/locales/zh.json');
    case ThemeI18n.EN:
    default:
      return import('@/utils/locales/en.json');
  }
};

/***************************  LOCALIZATION  ***************************/

export default function Locales({ children }: ChildrenProps) {
  const {
    state: { i18n }
  } = useConfig();

  const [messages, setMessages] = useState<Record<string, string> | Record<string, MessageFormatElement[]> | undefined>();

  useEffect(() => {
    loadLocaleData(i18n).then((d: { default: Record<string, string> | Record<string, MessageFormatElement[]> | undefined }) => {
      setMessages(d.default);
    });
  }, [i18n]);

  return (
    <>
      <Activity mode={messages ? 'visible' : 'hidden'}>
        <IntlProvider locale={i18n} defaultLocale="en" messages={messages}>
          {children as React.ReactElement}
        </IntlProvider>
      </Activity>
    </>
  );
}
