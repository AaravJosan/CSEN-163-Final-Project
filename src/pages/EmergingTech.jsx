import { Link } from "react-router-dom";
import "./EmergingTech.css";

export default function EmergingTech() {
  return (
    <article className="emerging-tech-page">
      <header className="emerging-tech-heading">
        <p className="emerging-tech-eyebrow">A possibility for the future</p>
        <h1 className="page-title">AI demand forecasting</h1>
        <p className="emerging-tech-intro">
          Cellar Deals could one day use past sales and inventory patterns to help dining
          services anticipate what students will want—and what might otherwise go unsold.
        </p>
      </header>

      <section className="panel emerging-tech-section">
        <h2>How it could help</h2>
        <p>
          A forecasting model could consider previous purchases, stock levels, popular menu
          items, and busy periods. Its estimates might help staff plan quantities, decide when
          to discount items, or highlight food that is less likely to sell before its best-by
          time.
        </p>
        <aside className="emerging-tech-example">
          For example, if sales records show that sandwiches often remain at the end of
          Fridays, a forecast could suggest preparing fewer or discounting them earlier.
        </aside>
      </section>

      <section className="panel emerging-tech-section">
        <h2>What research suggests</h2>
        <p>
          A 2024 study comparing forecasting approaches across three catering services found
          Random Forest and LSTM models among the most accurate. The researchers reported
          potential meal-waste reductions of 14% to 52% (Rodrigues et al., 2024).
        </p>
        <p>
          Research focused on university dining also points to useful signals such as menu
          preferences, campus activity, and temperature when estimating demand (Turker, 2025).
        </p>
      </section>

      <section className="panel emerging-tech-section">
        <h2>References</h2>
        <ol className="emerging-tech-references">
          <li>
            Rodrigues, M., Miguéis, V., Freitas, S., &amp; Machado, T. (2024).{" "}
            <em>
              Machine learning models for short-term demand forecasting in food catering
              services: A solution to reduce food waste.
            </em>{" "}
            <em>Journal of Cleaner Production, 435</em>, 140265.{" "}
            <a
              href="https://doi.org/10.1016/j.jclepro.2023.140265"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://doi.org/10.1016/j.jclepro.2023.140265
            </a>
          </li>
          <li>
            Turker, G. F. (2025).{" "}
            <em>
              Reducing food waste in campus dining: A data-driven approach to demand
              prediction and sustainability.
            </em>{" "}
            <em>Sustainability, 17</em>(2), 379.{" "}
            <a
              href="https://doi.org/10.3390/su17020379"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://doi.org/10.3390/su17020379
            </a>
          </li>
        </ol>
      </section>

      <section className="panel emerging-tech-section">
        <h2>Why it isn’t in this version</h2>
        <p>
          Useful forecasts depend on enough accurate sales and inventory history. Our team
          didn’t have access to Cellar’s real operational data, so demand prediction is a
          future possibility—not a feature currently used by this website.
        </p>
        <p>
          With the right data and ongoing review, this kind of planning could help reduce
          food waste, improve inventory decisions, and make more affordable food available
          to students.
        </p>
      </section>

      <Link className="button button--primary emerging-tech-back" to="/deals">
        Browse deals
      </Link>
    </article>
  );
}
