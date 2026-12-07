import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export function syncDesignTokens() {
  const designMdPath = path.resolve('DESIGN.md');
  const cssOutputPath = path.resolve('src/styles/tokens.css');

  if (!fs.existsSync(designMdPath)) {
    console.error('DESIGN.md not found.');
    return;
  }

  try {
    const fileContent = fs.readFileSync(designMdPath, 'utf-8');
    const { data } = matter(fileContent);

    if (!data || !data.tokens) {
      console.error('No tokens defined in DESIGN.md front matter.');
      return;
    }

    const cssVars = [];

    function parseTokens(obj, prefix = '') {
      for (const [key, value] of Object.entries(obj)) {
        const varName = prefix ? `${prefix}-${key}` : key;
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          parseTokens(value, varName);
        } else {
          cssVars.push(`  --${varName}: ${value};`);
        }
      }
    }

    parseTokens(data.tokens);

    const cssContent = `/* This file is auto-generated from DESIGN.md. Do not edit directly. */
:root {
${cssVars.join('\n')}
}
`;

    const outputDir = path.dirname(cssOutputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(cssOutputPath, cssContent, 'utf-8');
  } catch (error) {
    console.error('Error parsing DESIGN.md or writing CSS tokens:', error);
  }
}

import { fileURLToPath } from 'url';

const runDirectly = () => {
  try {
    const processPath = fs.realpathSync(process.argv[1]);
    const modulePath = fs.realpathSync(fileURLToPath(import.meta.url));
    return processPath === modulePath;
  } catch {
    return false;
  }
};

if (runDirectly()) {
  syncDesignTokens();
  console.log('Successfully generated CSS tokens to src/styles/tokens.css');
}
