import React, { createElement } from 'react';
import './index.css';
import { render } from 'react-dom';
import { App } from './App';
// Import Google Fonts for the CellStart brand
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cabin:wght@500;700&family=Poppins:wght@600;700&family=Source+Sans+Pro&display=swap');
`;
// Add font styles to head
const style = document.createElement('style');
style.innerHTML = fontStyles;
document.head.appendChild(style);
render(<App />, document.getElementById('root'));