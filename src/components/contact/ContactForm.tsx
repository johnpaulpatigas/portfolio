import { CheckCircle2, LoaderCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import styles from "./ContactForm.module.css";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type FormStatus = "idle" | "validating" | "success";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

const emptyValues: FormValues = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address, for example you@example.com.";
  }
  if (!values.message.trim()) errors.message = "Enter a message.";

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const timerRef = useRef<number | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const handleChange =
    (field: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      });

      if (status === "success") setStatus("idle");
    };

  const handleBlur = (field: FieldName) => () => {
    setErrors((current) => {
      const fieldError = validate(values)[field];
      if (fieldError === current[field]) return current;
      const next = { ...current };
      if (fieldError) next[field] = fieldError;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (["name", "email", "message"] as const).find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("validating");
    timerRef.current = window.setTimeout(() => {
      setValues(emptyValues);
      setStatus("success");
      timerRef.current = null;
    }, 650);
  };

  const dismissConfirmation = () => setStatus("idle");
  const isBusy = status === "validating";

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="contact-name">
          Name{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name")}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="contact-name-error"
          required
        />
        <p id="contact-name-error" className={styles.error} role="alert">
          {errors.name}
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email">
          Email{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby="contact-email-error"
          required
        />
        <p id="contact-email-error" className={styles.error} role="alert">
          {errors.email}
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">
          Message{" "}
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="What would you like to discuss?"
          value={values.message}
          onChange={handleChange("message")}
          onBlur={handleBlur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby="contact-message-error"
          required
        ></textarea>
        <p id="contact-message-error" className={styles.error} role="alert">
          {errors.message}
        </p>
      </div>

      <button
        type="submit"
        className={`button button--primary ${styles.submit}`}
        disabled={isBusy}
        aria-busy={isBusy}
      >
        {isBusy ? "Validating…" : "Send message"}
        {isBusy ? (
          <LoaderCircle size={16} strokeWidth={1.8} className={styles.spinner} aria-hidden="true" />
        ) : (
          <Send size={16} strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>

      {status === "success" && (
        <div ref={successRef} className={styles.success} role="status" tabIndex={-1}>
          <CheckCircle2 size={19} strokeWidth={1.8} aria-hidden="true" />
          <div className={styles.successCopy}>
            <strong>Form validated locally.</strong>
            <span>No email was sent. Connect a backend to deliver messages.</span>
          </div>
          <button
            type="button"
            className={styles.dismiss}
            onClick={dismissConfirmation}
            aria-label="Dismiss confirmation"
          >
            <X size={16} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      )}
    </form>
  );
}
