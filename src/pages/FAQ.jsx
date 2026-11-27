import { useState } from "react";
import "./FAQ.css";

const questions = [
  {
    question: "How can I place an order?",
    answer: "Choose your saree, add it to your cart and continue to checkout. You can send your order enquiry to our store through WhatsApp.",
  },
  {
    question: "Can I enquire about a saree before ordering?",
    answer: "Yes. Open the product details page and use the WhatsApp enquiry option to ask about the saree.",
  },
  {
    question: "Do you offer Cash on Delivery?",
    answer: "Cash on Delivery is available as a payment preference in the demo checkout. Actual availability must be confirmed by the store.",
  },
  {
    question: "Can I pay online?",
    answer: "You can select online payment as a preference. A real payment gateway has not yet been connected.",
  },
  {
    question: "How can I check my order enquiry?",
    answer: "Use the My Account page in this browser to see demo order enquiries saved here.",
  },
  {
    question: "How do I contact the store?",
    answer: "Use the Contact Us page or the WhatsApp enquiry links on the website.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <main className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">NEED A LITTLE HELP?</span>
        <h1>Frequently asked questions</h1>
        <p>Helpful answers to common shopping questions.</p>
      </div>

      <div className="faq-list">
        {questions.map((item, index) => (
          <section className="faq-item" key={item.question}>
            <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
              <span>{item.question}</span>
              <span>{open === index ? "−" : "+"}</span>
            </button>
            {open === index && <p>{item.answer}</p>}
          </section>
        ))}
      </div>
    </main>
  );
}