// App.test.js

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Health Tracker App', () => {
  test('renders input fields and calculate button', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/Height/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Weight/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Age/i)).toBeInTheDocument();
    expect(screen.getByText(/Calculate/i)).toBeInTheDocument();
  });

  test('shows error on invalid input', () => {
    render(<App />);
    fireEvent.click(screen.getByText(/Calculate/i));
    expect(screen.getByText(/Please enter valid/i)).toBeInTheDocument();
  });

  test('shows BMI result when valid input is entered', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Height/i), { target: { value: '170' } });
    fireEvent.change(screen.getByPlaceholderText(/Weight/i), { target: { value: '65' } });
    fireEvent.change(screen.getByPlaceholderText(/Age/i), { target: { value: '25' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'male' } });
    fireEvent.click(screen.getByText(/Calculate/i));
    expect(screen.getByText(/Your BMI:/i)).toBeInTheDocument();
  });

  test('switches to Calories tab and displays result', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Height/i), { target: { value: '170' } });
    fireEvent.change(screen.getByPlaceholderText(/Weight/i), { target: { value: '65' } });
    fireEvent.change(screen.getByPlaceholderText(/Age/i), { target: { value: '25' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'male' } });
    fireEvent.click(screen.getByText(/Calculate/i));
    fireEvent.click(screen.getByTestId('tab-calories'));
    expect(screen.getByText(/Ideal Calories:/i)).toBeInTheDocument();
  });

  test('shows sleep recommendation based on age', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Height/i), { target: { value: '160' } });
    fireEvent.change(screen.getByPlaceholderText(/Weight/i), { target: { value: '60' } });
    fireEvent.change(screen.getByPlaceholderText(/Age/i), { target: { value: '45' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'female' } });
    fireEvent.click(screen.getByText(/Calculate/i));
    fireEvent.click(screen.getByTestId('tab-sleep'));
    expect(screen.getByText(/Sleep:/i)).toBeInTheDocument();
  });

  test('switches to Hydration tab and shows water intake', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Height/i), { target: { value: '175' } });
    fireEvent.change(screen.getByPlaceholderText(/Weight/i), { target: { value: '70' } });
    fireEvent.change(screen.getByPlaceholderText(/Age/i), { target: { value: '30' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'male' } });
    fireEvent.click(screen.getByText(/Calculate/i));
    fireEvent.click(screen.getByTestId('tab-hydration'));
    expect(screen.getByText(/Water Intake:/i)).toBeInTheDocument();
  });

  test('only one tab is active at a time', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Height/i), { target: { value: '170' } });
    fireEvent.change(screen.getByPlaceholderText(/Weight/i), { target: { value: '65' } });
    fireEvent.change(screen.getByPlaceholderText(/Age/i), { target: { value: '22' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'male' } });
    fireEvent.click(screen.getByText(/Calculate/i));

    const bmiTab = screen.getByTestId('tab-bmi');
    const sleepTab = screen.getByTestId('tab-sleep');

    fireEvent.click(bmiTab);
    expect(bmiTab.classList.contains('active')).toBe(true);

    fireEvent.click(sleepTab);
    expect(sleepTab.classList.contains('active')).toBe(true);
    expect(bmiTab.classList.contains('active')).toBe(false);
  });

  test('shows error for zero height', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Height/i), { target: { value: '0' } });
    fireEvent.change(screen.getByPlaceholderText(/Weight/i), { target: { value: '60' } });
    fireEvent.change(screen.getByPlaceholderText(/Age/i), { target: { value: '25' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'male' } });
    fireEvent.click(screen.getByText(/Calculate/i));
    expect(screen.getByText(/Please enter valid/i)).toBeInTheDocument();
  });
});
