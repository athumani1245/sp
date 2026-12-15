import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import RenewLeaseModal from './RenewLeaseModal';

jest.mock('../../hooks/useLeases', () => ({
  useRenewLease: () => ({ mutateAsync: jest.fn(), isPending: false }),
}));

const lease = {
  id: '1',
  lease_number: 'L-1',
  start_date: '01-01-2026',
  end_date: '31-12-2026',
  rent_amount_per_unit: 1000,
  total_amount: 12000,
  status: 'ACTIVE',
};

beforeAll(() => {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as any;
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as any;
  window.MessageChannel = class {
    port1: any = {};
    port2 = { postMessage: () => setTimeout(() => this.port1.onmessage?.({})) };
  } as any;
});

const openModal = () =>
  render(<RenewLeaseModal visible onCancel={() => {}} onSuccess={() => {}} lease={lease} />);

test('end date follows the number of months, including above 24', () => {
  openModal();
  const months = screen.getByLabelText('Number of Months');
  const endDate = screen.getByLabelText('End Date');
  expect(endDate).toHaveValue('30-06-2027');

  fireEvent.change(months, { target: { value: '36' } });
  fireEvent.blur(months);

  expect(months).toHaveValue('36');
  expect(endDate).toHaveValue('31-12-2029');
});

test('an initial payment can be added', async () => {
  openModal();
  fireEvent.click(screen.getByRole('button', { name: /Add Payment/ }));
  fireEvent.mouseDown(screen.getByLabelText('Category'));
  fireEvent.click(await screen.findByTitle('Water'));
  fireEvent.change(screen.getByLabelText('Amount'), { target: { value: '500' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));

  expect(await screen.findByText('TSh 500')).toBeInTheDocument();
});
