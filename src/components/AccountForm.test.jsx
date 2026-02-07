import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AccountForm from "./AccountForm.jsx";

describe("AccountForm", () => {
  it("renders the form fields", () => {
    render(<AccountForm initialData={null} onSubmit={() => {}} errors={{}} />);

    expect(screen.getByLabelText(/platform name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/followers count/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/engagement rate/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/posts count/i)).toBeInTheDocument();
  });
});
