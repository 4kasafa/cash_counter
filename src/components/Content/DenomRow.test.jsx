import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import DenomRow from './DenomRow';

describe('DenomRow', () => {
  const updateCount = vi.fn();

  it('renders correctly', () => {
    render(<DenomRow denomination={100} count={5} updateCount={updateCount} />);
    
    expect(screen.getByText('100')).toBeInTheDocument();
    expect(screen.getByDisplayValue('5')).toBeInTheDocument();
    expect(screen.getByText('=')).toBeInTheDocument();
    expect(screen.getByText('500')).toBeInTheDocument();
  });

  it('calls updateCount with the correct value when the plus button is clicked', () => {
    render(<DenomRow denomination={100} count={5} updateCount={updateCount} />);
    
    const plusButton = screen.getByRole('button', { name: /plus/i });
    fireEvent.click(plusButton);
    
    expect(updateCount).toHaveBeenCalledWith(100, 6);
  });

  it('calls updateCount with the correct value when the minus button is clicked', () => {
    render(<DenomRow denomination={100} count={5} updateCount={updateCount} />);
    
    const minusButton = screen.getByRole('button', { name: /minus/i });
    fireEvent.click(minusButton);
    
    expect(updateCount).toHaveBeenCalledWith(100, 4);
  });

  it('does not allow the count to go below zero', () => {
    render(<DenomRow denomination={100} count={0} updateCount={updateCount} />);
    
    const minusButton = screen.getByRole('button', { name: /minus/i });
    fireEvent.click(minusButton);
    
    expect(updateCount).toHaveBeenCalledWith(100, 0);
  });

  it('calls updateCount with the correct value when the input is changed', () => {
    render(<DenomRow denomination={100} count={5} updateCount={updateCount} />);
    
    const input = screen.getByDisplayValue('5');
    fireEvent.change(input, { target: { value: '10' } });
    
    expect(updateCount).toHaveBeenCalledWith(100, 10);
  });

  it('handles invalid input correctly', () => {
    render(<DenomRow denomination={100} count={5} updateCount={updateCount} />);
    
    const input = screen.getByDisplayValue('5');
    fireEvent.change(input, { target: { value: 'abc' } });
    
    expect(updateCount).toHaveBeenCalledWith(100, 0);
  });
});
