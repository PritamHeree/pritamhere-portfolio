export interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function validateContactFields(body: ContactPayload): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").replace(/[\r\n]+/g, " ").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    errors.name = "Name must be between 2 and 120 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    errors.email = "Please provide a valid email address.";
  }
  if (subject.length < 3 || subject.length > 200) {
    errors.subject = "Subject must be between 3 and 200 characters.";
  }
  if (message.length < 10 || message.length > 5000) {
    errors.message = "Message must be between 10 and 5000 characters.";
  }
  return errors;
}

export function validateContactPayload(body: ContactPayload) {
  const errors = validateContactFields(body);
  const firstError =
    errors.name ?? errors.email ?? errors.subject ?? errors.message;
  if (firstError) {
    return { ok: false as const, error: firstError };
  }

  return {
    ok: true as const,
    data: {
      name: (body.name ?? "").trim(),
      email: (body.email ?? "").trim(),
      subject: (body.subject ?? "").replace(/[\r\n]+/g, " ").trim(),
      message: (body.message ?? "").trim(),
    },
  };
}
