import "./Testimonials.css";

const testimonialsData = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Product Manager",
    image: "https://i.pravatar.cc/150?img=32",
    content: "Working with Akarshak has been effortless. He understands requirements quickly, communicates clearly, and provides clean backend code with strong database structure. His API designs are exceptionally efficient and well-documented."
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Frontend Developer",
    image: "https://i.pravatar.cc/150?img=45",
    content: "Akarshak's attention to detail is impressive. He consistently delivers high-quality code and is always willing to help the team. His problem-solving skills have been invaluable to our project's success."
  },
  {
    id: 3,
    name: "Anjali Patel",
    role: "UI/UX Designer",
    image: "https://i.pravatar.cc/150?img=22",
    content: "Collaborating with Akarshak has been a pleasure. He has a great eye for design implementation and ensures the final product matches the design specs perfectly while maintaining optimal performance."
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2 className="section-title">Testimonials()</h2>

      <div className="testimonial-cards">
        {testimonialsData.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <img src={testimonial.image} alt={testimonial.name} />
            <h4>{testimonial.name}</h4>
            <span>{testimonial.role}</span>
            <p>{testimonial.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
