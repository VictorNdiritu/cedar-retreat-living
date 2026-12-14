import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  IMMIGRATION_FORM_ENDPOINT,
  ImmigrationHelpForm,
} from "@/components/pages/ImmigrationHelpPage";

describe("immigration help request delivery", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("requires consent to third-party sharing before it can be submitted", () => {
    render(<ImmigrationHelpForm />);
    const consent = screen.getByRole("checkbox") as HTMLInputElement;
    expect(consent.required).toBe(true);
    expect(consent.name).toBe("third_party_consent");
  });

  it("sends the request with its subject and consent flag", async () => {
    const fetchSpy = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchSpy);

    render(<ImmigrationHelpForm />);
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Amina Example" } });
    fireEvent.change(screen.getByLabelText("Your email address"), {
      target: { value: "amina@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Nationality/), { target: { value: "Kenyan" } });
    fireEvent.click(screen.getByRole("checkbox"));

    const form = screen.getByLabelText("Your name").closest("form");
    if (!form) throw new Error("Immigration help form was not found");
    fireEvent.submit(form);

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1));

    const [endpoint, options] = fetchSpy.mock.calls[0] ?? [];
    expect(endpoint).toBe(IMMIGRATION_FORM_ENDPOINT);
    expect(options?.method).toBe("POST");

    const body = options?.body;
    if (!(body instanceof FormData)) throw new Error("Details were not submitted as form data");
    expect(body.get("name")).toBe("Amina Example");
    expect(body.get("nationality")).toBe("Kenyan");
    expect(body.get("third_party_consent")).toBe("yes");
    expect(body.get("_subject")).toBe("New Cedar Retreat immigration help request");
  });
});
