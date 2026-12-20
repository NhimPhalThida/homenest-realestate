import { properties } from "../data/properties";
export default function About() {
  return (
    <section className="shell section">
      <p className="eyebrow">Our philosophy</p>
      <h2>
        More than a property.
        <br />A place to belong.
      </h2>
      <p className="muted my-6 max-w-2xl leading-relaxed">
        HomeNest is a modern real estate website concept focused on making
        property discovery simple, beautiful and accessible.
      </p>
      <img
        className="detail-image"
        src={properties[1].image}
        alt="Illustrative modern interior"
      />
      <p className="muted mt-6">
        This independent frontend portfolio project uses fictional property
        listings and illustrative stock photography.
      </p>
    </section>
  );
}
