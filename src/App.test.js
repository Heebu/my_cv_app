import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { NAV, PRODUCTS } from './data';

// Stands in for a 3D scene that fails to start.
jest.mock('./scene/DeviceScene', () => ({
  __esModule: true,
  default: () => {
    throw new Error('scene failed');
  },
}));

// Browser features that jsdom does not have.
class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// A 2D context whose every method does nothing.
const context2d = () =>
  new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => ({ addColorStop() {} })), set: (t, k, v) => { t[k] = v; return true; } });

let webgl2;
const original = {};

beforeEach(() => {
  webgl2 = false;
  localStorage.clear();
  original.getContext = HTMLCanvasElement.prototype.getContext;
  window.IntersectionObserver = Observer;
  window.ResizeObserver = Observer;
  window.scrollTo = () => {};
  window.matchMedia = (media) => ({
    media,
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
  HTMLCanvasElement.prototype.getContext = (type) => {
    if (type === '2d') return context2d();
    return type === 'webgl2' && webgl2 ? { getExtension: () => null } : null;
  };
});

afterEach(() => {
  HTMLCanvasElement.prototype.getContext = original.getContext;
});

test('shows the headline, every section and every product', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/I build software/);
  NAV.forEach(({ id }) => expect(container.querySelector(`section#${id}`)).toBeInTheDocument());
  PRODUCTS.forEach((p) => expect(screen.getByRole('heading', { level: 4, name: p.title })).toBeInTheDocument());
});

test('without WebGL 2 it uses the flat hero', () => {
  const { container } = render(<App />);
  expect(document.documentElement).not.toHaveClass('has-scene');
  expect(container.querySelector('.hero-canvas')).toBeInTheDocument();
});

test('the page survives a 3D scene that fails', async () => {
  webgl2 = true;
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  const { container } = render(<App />);
  expect(document.documentElement).toHaveClass('has-scene');
  await waitFor(() => expect(document.documentElement).not.toHaveClass('has-scene'));
  expect(container.querySelector('.hero-canvas')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  log.mockRestore();
});

test('the theme button switches and remembers the theme', () => {
  render(<App />);
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  fireEvent.click(screen.getAllByRole('button', { name: /theme|light|dark/i })[0]);
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(localStorage.getItem('theme')).toBe('light');
});
