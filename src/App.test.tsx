// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import App from './App';

test('renders the about route', () => {
  render(<MemoryRouter initialEntries={['/about']}><App /></MemoryRouter>);
  expect(screen.getByText(/GeoTIFF imagery/)).toBeTruthy();
});
