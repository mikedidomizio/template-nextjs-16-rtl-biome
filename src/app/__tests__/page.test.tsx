import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from '../page';

test('Home', () => {
  render(<Home />);
  expect(
    screen.getByRole('heading', {
      name: /to get started, edit the page\.tsx file\./i,
    }),
  ).toBeVisible();
});
