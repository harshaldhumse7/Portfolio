// src/ContactForm.js
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const form = useRef();
  const [sent, setSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", form.current, "YOUR_USER_ID")
      .then((result) => {
        setSent(true);
        form.current.reset();
      })
      .catch((error) => {
        console.error(error.text);
      });
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="grid gap-4 max-w-xl mx-auto mt-6">
      <input name="user_name" type="text" placeholder="Your Name" required className="p-3 rounded border" />
      <input name="user_email" type="email" placeholder="Your Email" required className="p-3 rounded border" />
      <textarea name="message" placeholder="Your Message" required rows="5" className="p-3 rounded border"></textarea>
      <button type="submit" className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Send</button>
      {sent && <p className="text-green-500 text-sm mt-2">Message sent successfully!</p>}
    </form>
  );
}

export default ContactForm;
