import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Samurai Arsenal title", () => {
  render(<App />);
  const title = screen.getByText(/Samurai Arsenal/i);
  expect(title).toBeInTheDocument();
});