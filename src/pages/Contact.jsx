import { useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import PageHeader from "../components/PageHeader";
import {
  contact,
  whatsappLink,
  gmailLink,
  instagramUrl,
  whatsappCustom,
  gmailCustom,
} from "../data/contact";
import "./Contact.css";

const topics = ["General enquiry", "Occupational Therapy"];

function Contact() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Build the message text from what the visitor typed
  const buildText = () =>
    `Hello World of Wellness, my name is ${name.trim()}.\nTopic: ${topic}\n\n${message.trim()}`;

  // Validate, then open the chosen app
  const send = (type) => {
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (message.trim().length < 5) {
      setError("Please write a short message.");
      return;
    }
    setError("");

    const url =
      type === "whatsapp"
        ? whatsappCustom(buildText())
        : gmailCustom(`Enquiry: ${topic}`, buildText());

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main>
        <PageMeta
        title="Contact Us"
        description="Contact World of Wellness by WhatsApp, email or Instagram."
      />
      <PageHeader
        label="Contact us"
        title={
          <>
            Let's talk about <em>your child</em>
          </>
        }
        intro="Message us on WhatsApp or by email and we will get back to you."
      />

      <section className="contact">
        <div className="container contact__grid">
          {/* Contact options */}
          <div>
            <ul className="contact__options">
              <li>
                <p className="label">WhatsApp</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  {contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <p className="label">Email</p>
                <a href={gmailLink()} target="_blank" rel="noopener noreferrer">
                  {contact.email}
                </a>
              </li>
              <li>
                <p className="label">Instagram</p>
                {instagramUrl ? (
                  <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                    @{contact.instagramHandle}
                  </a>
                ) : (
                  <span className="contact__soon">Coming soon</span>
                )}
              </li>
            </ul>
          </div>

          {/* Enquiry form */}
          <div className="contact__form">
            <p className="label">Send an enquiry</p>

            <label htmlFor="name">Your name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              maxLength={80}
            />

            <label htmlFor="topic">Topic</label>
            <select
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>

            <label htmlFor="message">Your message</label>
            <textarea
              id="message"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
            />

            <p className="contact__note">
              Please don't include diagnoses, medical reports or photographs
              in your message. See our{" "}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>

            {error && (
              <p className="contact__error" role="alert">
                {error}
              </p>
            )}

            <div className="contact__buttons">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => send("whatsapp")}
              >
                Send on WhatsApp
              </button>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => send("email")}
              >
                Send by Email
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;