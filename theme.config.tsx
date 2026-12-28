import React from 'react';
import { DocsThemeConfig } from 'nextra-theme-docs';
import { useRouter } from 'next/router';

const config: DocsThemeConfig = {
  logo: <strong>SoreBot</strong>,
  project: {
    link: 'https://github.com/sorebot/sorebot-docs',
  },
  docsRepositoryBase: 'https://github.com/sorebot/sorebot-docs/tree/main',
  footer: {
    text: `© ${new Date().getFullYear()} SoreBot. All Rights Reserved.`,
  },
  useNextSeoProps() {
    const { asPath } = useRouter();
    const titleTemplate = asPath !== '/' ? '%s - SoreBot Docs' : 'SoreBot Docs';

    return {
      titleTemplate,
    };
  },
};

export default config;
