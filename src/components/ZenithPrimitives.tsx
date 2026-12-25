import { ReactNode } from 'react';

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={'eyebrow ' + (dark ? 'eyebrow-dark' : '')}><i />{children}</span>;
}

export function Brand({ dark = false }: { dark?: boolean }) {
  return <a className="brand" href="#home" aria-label="Zenith Logistics home">
    <img src="/images/Zenith_Logo.jpeg" alt="Zenith Logistics logo" />
    <span><strong className={dark ? 'brand-name brand-name-dark' : 'brand-name'}>ZENITH</strong><small className={dark ? 'brand-sub brand-sub-dark' : 'brand-sub'}>LOGISTICS</small></span>
  </a>;
}
