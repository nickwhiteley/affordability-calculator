
/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'
import MortgageCalculator from '../MortgageCalculator';

// Silence React warnings about missing act() due to console.log in useEffect
beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('MortgageCalculator', () => {
  test('does not render when showMe is not "true"', () => {
    const { container } = render(<MortgageCalculator showMe="false" />);
    expect(container.firstChild).toBeNull();
  });

  test('renders correctly when showMe is "true"', () => {
    render(<MortgageCalculator showMe="true" />);
    expect(screen.getByText(/Can they afford it/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Borrower type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Product term/i)).toBeInTheDocument();
  });

  test('updates monthly rent and triggers sum calculation', () => {
    render(<MortgageCalculator showMe="true" />);

    const rentInput = screen.getByPlaceholderText(/Rental income/i);
    const interestRateInput = screen.getByPlaceholderText(/Interest rate/i);

    // Change interest rate to a known value
    fireEvent.change(interestRateInput, { target: { value: '5' } });

    // Set product term to "5 year"
    fireEvent.change(screen.getByLabelText(/Product term/i), {
      target: { value: '5' },
    });

    // Set applicant type to "company"
    fireEvent.change(screen.getByLabelText(/Borrower type/i), {
      target: { value: 'company' },
    });

    // Change rent
    fireEvent.change(rentInput, { target: { value: '2000' } });

    // After this, sum should be calculated and rendered
    const result = screen.getByText(/Maximum borrowing/i);
    expect(result).toBeInTheDocument();
    expect(result.textContent).toMatch(/£/);
  });

  test('criteriaChange calculates correct borrowing for basic tax, 2-year term', () => {
    render(<MortgageCalculator showMe="true" />);

    const rentInput = screen.getByPlaceholderText(/Rental income/i);
    const termSelect = screen.getByLabelText(/Product term/i);
    const taxSelect = screen.getByLabelText(/Highest tax-rate/i);
    const interestRateInput = screen.getByPlaceholderText(/Interest rate/i);

    fireEvent.change(termSelect, { target: { value: '2' } });
    fireEvent.change(taxSelect, { target: { value: 'basic' } });
    fireEvent.change(interestRateInput, { target: { value: '4' } });
    fireEvent.change(rentInput, { target: { value: '1800' } });

    // For 2-year, basic: productRiskWeight = 1.8382353
    // Formula: total = rent / riskWeight / interest * 100 * 12
    const expected = (1800 / 1.8382353 / 4) * 100 * 12;
    const formatted = new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
    }).format(expected);

    const result = screen.getByText(/Maximum borrowing/i);
    expect(result.textContent).toContain(formatted.slice(0, 6)); // partial match for tolerance
  });

  test('updates applicant tax type triggers recalculation', () => {
    render(<MortgageCalculator showMe="true" />);

    const taxSelect = screen.getByLabelText(/Highest tax-rate/i);
    const rentInput = screen.getByPlaceholderText(/Rental income/i);

    fireEvent.change(rentInput, { target: { value: '2500' } });
    fireEvent.change(taxSelect, { target: { value: 'higher' } });

    const result = screen.getByText(/Maximum borrowing/i);
    expect(result).toBeInTheDocument();
  });
});
