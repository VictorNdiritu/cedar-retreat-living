import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { VisitRequestForm } from "@/components/VisitFormSection";

describe("visit request delivery", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends visit details to the supplied Formspree form", async () => {
    const fetchSpy = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchSpy);

    render(<VisitRequestForm />);
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Amina Example" } });
    fireEvent.change(screen.getByLabelText("Your email address"), {
      target: { value: "amina@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Your phone number"), {
      target: { value: "+254700000000" },
    });

    const form = screen.getByLabelText("Your name").closest("form");
    if (!form) throw new Error("Visit request form was not found");
    fireEvent.submit(form);

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1));

    const [endpoint, options] = fetchSpy.mock.calls[0] ?? [];
    expect(endpoint).toBe("https://formspree.io/f/mdegrdoz");
    expect(options?.method).toBe("POST");

    const body = options?.body;
    if (!(body instanceof FormData)) throw new Error("Visit details were not submitted as form data");
    expect(body.get("name")).toBe("Amina Example");
    expect(body.get("email")).toBe("amina@example.com");
    expect(body.get("phone")).toBe("+254700000000");
    expect(body.get("_subject")).toBe("New Anderson Gardens visit request");
  });
});