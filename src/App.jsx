import { useEffect, useRef } from 'react';
import { SITE_MARKUP } from './siteMarkup';

/**
 * Ponte de migração: mantém a interface e as regras existentes funcionando
 * enquanto o projeto passa para React. O DOM legado fica isolado em um único
 * ponto e pode ser convertido em componentes aos poucos, sem reescrever o
 * cardápio inteiro de uma vez.
 */
export default function App() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    let cancelled = false;

    const startLegacyApp = async () => {
      if (cancelled) return;
      await import('./appRuntime.js');
      if (!cancelled) {
        window.dispatchEvent(new CustomEvent('batatas:react-ready'));
      }
    };

    startLegacyApp();

    return () => {
      cancelled = true;
    };
  }, []);

  return <div id="react-root" dangerouslySetInnerHTML={{ __html: SITE_MARKUP }} />;
}
