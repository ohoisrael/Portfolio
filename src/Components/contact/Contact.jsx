import React, { useRef, useState } from "react";
import SectionTitle from "../SectionTitle";
import "./contact.css";

const EMAIL = "ohoisrael@gmail.com";

// EmailJS reads localStorage while it loads, which throws for visitors who block
// site storage. Loading it on its own keeps the rest of the page working for them.
const emailjsReady = import("@emailjs/browser").catch(() => null);

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const { default: emailjs } = await emailjsReady;
      await emailjs.sendForm(
        "service_7h46ehl",
        "template_plpbj1h",
        form.current,
        { publicKey: "vw1q-3zGwxFNMM-lk" }
      );
      form.current.reset();
      setStatus("success");
    } catch (error) {
      console.error("EMAILJS ERROR:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container split">
        <div>
          <SectionTitle>Start a project</SectionTitle>
          <p className="contact__note">We usually reply within a day.</p>
          <a className="link contact__channel" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a
            className="link contact__channel"
            href="https://wa.me/+233550240615"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp +233 55 024 0615
          </a>
        </div>

        <form
          ref={form}
          className="contact__form"
          onSubmit={sendEmail}
          data-reveal
        >
          <label>
            Your name
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            About your project
            <textarea name="message" rows="4" required />
          </label>
          <button
            type="submit"
            className="btn btn--accent splash"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="contact__status" role="status">
            {status === "success" && "Thanks, we'll get back to you soon."}
            {status === "error" && (
              <>
                Your message didn't send. Please email us at{" "}
                <a className="link" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>{" "}
                instead.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
