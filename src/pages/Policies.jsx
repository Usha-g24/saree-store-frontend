import { Link, useParams } from "react-router-dom";
import "./Policies.css";

const policyContent = {
  shipping: {
    title: "Shipping Policy",
    intro: "Shipping details will be confirmed by Saree Store when your order enquiry is reviewed.",
    sections: [
      ["Delivery availability", "Delivery service and availability depend on the customer's delivery location."],
      ["Shipping charges", "Any applicable shipping charges will be communicated before the order is confirmed."],
      ["Delivery timelines", "Expected delivery timelines will be shared by the store after confirming the order."],
    ],
  },
  returns: {
    title: "Return & Refund Policy",
    intro: "Please contact Saree Store before returning or exchanging an item.",
    sections: [
      ["Return requests", "Return or exchange requests must be discussed with the store."],
      ["Product condition", "The store will confirm the applicable condition and requirements for any return."],
      ["Refunds", "Any refund eligibility and process will be communicated by the store after reviewing the request."],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "This frontend demo stores some information in your browser only.",
    sections: [
      ["Browser storage", "Cart, wishlist, demo profile and demo order information are stored in your browser's local storage."],
      ["WhatsApp", "When you choose a WhatsApp enquiry, the message is opened in WhatsApp. You decide whether to send it."],
      ["Future website services", "A full privacy policy must be updated when real accounts, analytics, payment services or a backend are connected."],
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "This website is currently a frontend demonstration for Saree Store.",
    sections: [
      ["Product information", "Product names, prices and descriptions currently shown are sample information and must be verified by the store."],
      ["Orders", "Submitting a demo enquiry does not automatically confirm an order."],
      ["Payments", "No payment is processed by this frontend demo."],
    ],
  },
};

export default function Policies() {
  const { type } = useParams();
  const policy = policyContent[type];

  if (!policy) {
    return (
      <main className="page-section container empty-page">
        <h1>Page not found</h1>
        <Link to="/" className="btn btn-dark">Go home</Link>
      </main>
    );
  }

  return (
    <main className="page-section container policy-page">
      <div className="page-heading">
        <span className="eyebrow">SAREE STORE</span>
        <h1>{policy.title}</h1>
        <p>{policy.intro}</p>
      </div>

      {policy.sections.map(([heading, content]) => (
        <section className="policy-section" key={heading}>
          <h2>{heading}</h2>
          <p>{content}</p>
        </section>
      ))}

      <nav className="policy-links" aria-label="Other policies">
        {Object.entries(policyContent)
          .filter(([key]) => key !== type)
          .map(([key, item]) => (
            <Link key={key} to={`/policy/${key}`}>{item.title}</Link>
          ))}
        <Link to="/faq">FAQ</Link>
      </nav>
    </main>
  );
}