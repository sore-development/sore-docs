import React from 'react';
import { DocsThemeConfig } from 'nextra-theme-docs';
import { useRouter } from 'next/router';

const config: DocsThemeConfig = {
  logo: <strong>SoreBot</strong>,
  project: {
    link: 'https://github.com/sore-development/sore-docs',
  },
  docsRepositoryBase: 'https://github.com/sore-development/sore-docs/tree/main',
  footer: {
    text: `© ${new Date().getFullYear()} SoreBot. All Rights Reserved.`,
  },
  useNextSeoProps() {
    const { asPath } = useRouter();
    const titleTemplate = asPath !== '/' ? '%s - Sore Docs' : 'Sore Docs';

    return {
      titleTemplate,
    };
  },
};

export default config;
