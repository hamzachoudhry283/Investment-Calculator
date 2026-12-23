import React from 'react';
import logo from '../assets/investment-calculator-logo.png';

export default function Header() {
  return React.createElement(
    'header',
    { id: 'header' },
    React.createElement('img', { src: logo, alt: 'Logo showing a money bag' }),
    React.createElement('h1', null, 'Investment Calculator')
  );
}