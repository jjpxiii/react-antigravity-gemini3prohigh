import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SearchTypeahead from "../components/SearchTypeahead";
import { BrowserRouter } from "react-router-dom";

// Wrapper for routing context
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("SearchTypeahead", () => {
  it("renders the input", () => {
    renderWithRouter(<SearchTypeahead />);
    const input = screen.getByPlaceholderText(/Search for a character/i);
    expect(input).toBeInTheDocument();
  });

  it("updates value on change", () => {
    renderWithRouter(<SearchTypeahead />);
    const input = screen.getByPlaceholderText(/Search for a character/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Homer" } });
    expect(input.value).toBe("Homer");
  });

  // Mocking fetch would be needed for deeper tests, but this checks basic rendering loop.
});
