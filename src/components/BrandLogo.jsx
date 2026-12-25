import React from 'react';
import { assetPath } from '../utils/assetPath';

// Official artwork from the brand kit. Use "reversed" on charcoal only.
// Minimum widths with the tagline: 220px horizontal, 170px vertical.
const LOGOS = {
  horizontal: { ratio: 1383.8 / 262.41, 'full-colour': 'advithiya-horizontal.svg', reversed: 'advithiya-horizontal-reversed.svg' },
  vertical: { ratio: 650.98 / 462.56, 'full-colour': 'advithiya-vertical.svg', reversed: 'advithiya-vertical-reversed.svg' }
};

export const BrandLogo = ({
  variant = 'full-colour', // 'full-colour', 'reversed'
  type = 'horizontal', // 'horizontal', 'vertical'
  width = 220,
  className = ''
}) => (
  <img
    className={`brand-logo ${className}`}
    src={assetPath(`images/brand/${LOGOS[type][variant]}`)}
    alt="Advithiya – Crafting Possibilities"
    width={width}
    height={Math.round(width / LOGOS[type].ratio)}
    style={{ display: 'block', flexShrink: 0 }}
  />
);

export default BrandLogo;
