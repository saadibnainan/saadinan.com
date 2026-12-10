import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource/radio-canada-big/latin-400.css';
import '@fontsource/radio-canada-big/latin-700.css';
import '@fontsource/radio-canada/latin-400.css';
import '@fontsource/radio-canada/latin-500.css';
import './site.css';
import type {ReactNode} from 'react';
import {Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation} from 'react-router';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug, themeModes} from './astryx-themes';

export function Layout({children}: {children: ReactNode}) {
  const lang = useLocation().pathname.startsWith('/de') ? 'de' : 'en';
  return (
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1f40be" />
        <meta name="color-scheme" content="light" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'light'}>
      <Outlet />
    </Theme>
  );
}
