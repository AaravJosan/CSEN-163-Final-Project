import { Link } from "react-router-dom";
import "./Profile.css";

const SECTIONS = [
  {
    title: "Ordering",
    points: [
      "Items are close to their best-by time, so they’re marked down or free.",
      "Add items to your cart, pick a pickup window and tap Buy now. You pay with dining points.",
      "Your items are held for you as soon as the order is placed.",
    ],
  },
  {
    title: "Picking up",
    points: [
      "Go to the Cellar counter in Benson Center during your pickup window.",
      "Show the order code (like CD-4821) from My orders. Wait until it says Ready.",
      "Pick up before the item’s best-by time. The cart warns you if a window is too late.",
    ],
  },
  {
    title: "Cancelling and refunds",
    points: [
      "You can cancel from My orders while the order is still Preparing. Your points come straight back.",
      "Once it’s Ready, talk to Cellar staff at the counter.",
      "If you don’t pick up by the end of your window, the order goes back on sale and your points are refunded.",
    ],
  },
  {
    title: "Dining points",
    points: [
      "Your balance is shown at the top of every page.",
      "If you’re short at checkout, add funds and the order is placed right after.",
    ],
  },
  {
    title: "Allergies",
    points: [
      "Each item lists its common allergens. Items are made in a shared kitchen, so ask staff if you have a severe allergy.",
    ],
  },
];

export default function Help() {
  return (
    <div className="profile-page">
      <h1 className="page-title">Help & FAQs</h1>
      {SECTIONS.map((section) => (
        <section className="panel help-section" key={section.title}>
          <h2>{section.title}</h2>
          <ul>
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
      <section className="panel help-section" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <div className="help-faq-list">
          <details className="help-faq">
            <summary>How do I place an order?</summary>
            <p>
              Add items to your cart, choose an available pickup window, then select Buy now.
              Your dining points are charged when the order is placed.
            </p>
          </details>
          <details className="help-faq">
            <summary>Why can’t I choose some pickup windows?</summary>
            <p>
              Orders need to be picked up before every item’s best-by time. The cart disables
              pickup windows that are too late.
            </p>
          </details>
          <details className="help-faq">
            <summary>Can I cancel my order?</summary>
            <p>
              You can cancel an order while it is Preparing from My orders. Your dining points
              will be refunded. If it is already Ready, ask Cellar staff for help.
            </p>
          </details>
          <details className="help-faq">
            <summary>What happens if I miss my pickup window?</summary>
            <p>
              The order is marked unclaimed, the items go back on sale, and your dining points
              are refunded.
            </p>
          </details>
          <details className="help-faq">
            <summary>Where do I pick up my order?</summary>
            <p>
              Pick it up at the Cellar counter in Benson Center during your selected pickup
              window. Show your order code from My orders.
            </p>
          </details>
          <details className="help-faq">
            <summary>What if I have a food allergy?</summary>
            <p>
              Common allergens are listed on each item, but food is prepared in a shared
              kitchen. Ask Cellar staff before ordering if you have a severe allergy.
            </p>
          </details>
        </div>
      </section>
      <Link className="button button--primary" to="/deals" style={{ alignSelf: "flex-start" }}>
        Browse deals
      </Link>
    </div>
  );
}
