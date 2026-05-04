import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import Counter from "./Counter";

test('renders learn react link', () => {
  render(<App   label="click me"/>);
  expect(screen.getByText("Click me")).toBeInTheDocument(); 
});


test.only("renders button", () => {
  // test code
});



test("increments counter", () => {
  render(<Counter />);
  
  fireEvent.click(screen.getByText("Increment"));
  
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});