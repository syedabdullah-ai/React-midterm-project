import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
});

test('each catalog detail points to its own sample route', () => {
  render(<App />);
  const links = screen.getAllByRole('link', { name: /Product details for Express Delivery/ });
  expect(links).toHaveLength(10);
  links.forEach((link, index) => expect(link).toHaveAttribute('href', '/p-d-' + (index + 1)));
});

test('cart quantity, subtotal and removal work with persistence', () => {
  const view = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Add Express Delivery · Option 01 to cart' }));
  fireEvent.click(screen.getByRole('link', { name: 'Demo cart, 1 items' }));
  fireEvent.click(screen.getByRole('button', { name: 'Increase Express Delivery · Option 01' }));
  expect(within(screen.getByRole('complementary')).getByText('$20.00')).toBeInTheDocument();
  view.unmount();
  render(<App />);
  expect(screen.getByRole('link', { name: 'Demo cart, 2 items' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Remove Express Delivery · Option 01' }));
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
});

test('support prepares a draft and does not send a message', () => {
  window.history.replaceState({}, '', '/support');
  render(<App />);
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Fictional request only' } });
  fireEvent.click(screen.getByRole('button', { name: 'Prepare draft' }));
  expect(screen.getByLabelText('Your draft')).toHaveValue('Support request (demo)\nTopic: Product options\n\nFictional request only');
  expect(screen.getByText('Draft ready. Nothing was sent or stored.')).toBeInTheDocument();
});
