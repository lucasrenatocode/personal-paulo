import { useEffect } from 'react';

/** Trava o scroll da página enquanto o menu mobile está aberto. */
export function useBodyLock(locked: boolean) {
  useEffect(() => {
    document.body.classList.toggle('menu-open', locked);
    return () => document.body.classList.remove('menu-open');
  }, [locked]);
}
