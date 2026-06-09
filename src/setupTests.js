import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';

if (typeof window !== 'undefined' && window.HTMLElement && typeof window.HTMLElement.prototype.scrollTo !== 'function') {
  window.HTMLElement.prototype.scrollTo = function () {};
}

afterEach(() => {
  cleanup();
});
