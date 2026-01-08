import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";

export default function Testimonials() {
  return (
    <section className="testimonials">
      <h2>
        Customer <span>Testimonials</span>
      </h2>

      <p className="subtitle">
        Real Stories from Those Who Found Home with Us
      </p>

      <div className="testimonial-container">
        <div className="testimonial-card">
          <img src={user1} />
          <h4>Donald Jackman</h4>
          <span>Marketing Manager</span>
          <p>From the very first meeting, they understood my vision and helped me find the perfect property.</p>
        </div>

        <div className="testimonial-card">
          <img src={user2} />
          <h4>Richard Nelson</h4>
          <span>UI/UX Designer</span>
          <p>They guided me throughout the process and made everything smooth and stress-free.</p>
        </div>

        <div className="testimonial-card">
          <img src={user3} />
          <h4>James Washington</h4>
          <span>Co-Founder</span>
          <p>Excellent service and support. Truly reliable.</p>
        </div>
      </div>
    </section>
  );
}
