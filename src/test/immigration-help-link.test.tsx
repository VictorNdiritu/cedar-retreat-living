import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/SiteLayout", () => ({
  SiteLayout: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import "@/i18n";
import { ResourcesPage } from "@/components/pages/ResourcesPage";
import { ImmigrationHelpPage } from "@/components/pages/ImmigrationHelpPage";

describe("immigration help entry point", () => {
  it("links the 'Can I legally live in Kenya?' FAQ to the help form", () => {
    render(<ResourcesPage lang="en" />);
    fireEvent.click(screen.getByText("Can I legally live in Kenya?"));
    const link = screen.getByRole("link", { name: "Request immigration help" });
    expect(link.getAttribute("href")).toBe("/immigration-help");
  });

  it("shows the third-party counsel and fees notice on the form page", () => {
    render(<ImmigrationHelpPage lang="en" />);
    expect(screen.getByText(/independent legal counsel, who is a third party/)).toBeTruthy();
    expect(screen.getByText(/may be subject to fees/)).toBeTruthy();
  });
});
