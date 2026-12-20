import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { properties } from "../data/properties";
export default function Contact() {
  const [params] = useSearchParams();
  const property = properties.find(
    (p) => p.id === Number(params.get("property"))
  );
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="shell section text-center">
      <p className="eyebrow">Start a conversation</p>
      <h2>Let's find your next home.</h2>
      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        onChange={() => setSubmitted(false)}
      >
        <label>
          Full name
          <input required name="name" autoComplete="name" />
        </label>
        <label>
          Email address
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Message
          <textarea
            required
            name="message"
            rows="5"
            defaultValue={
              property
                ? `I would like more information about ${property.name}.`
                : ""
            }
          />
        </label>
        <button className="primary">Send inquiry</button>
        <p role="status" className="muted text-sm">
          {submitted
            ? "Demo inquiry validated successfully. No message was sent."
            : "Demo form — no message will be sent."}
        </p>
      </form>
    </section>
  );
}
