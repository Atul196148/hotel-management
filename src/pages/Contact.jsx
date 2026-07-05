import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
      <Navbar />

      <div
        style={{
          color: "white",
          maxWidth: "700px",
          margin: "80px auto",
          padding: "30px",
          background: "#1f1f2e",
          borderRadius: "15px",
          boxShadow: "0 0 10px rgba(0,0,0,0.4)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#9b5cff" }}>
          Contact Us
        </h1>

        <p
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#ccc",
          }}
        >
          We'd love to hear from you! Feel free to contact us.
        </p>

        <h3>📞 Phone</h3>
        <p>+91 98765 43210</p>

        <h3>📧 Email</h3>
        <p>support@stayfinder.com</p>

        <h3>📍 Address</h3>
        <p>
          StayFinder Hotels Pvt. Ltd.
          <br />
          2nd Floor, Tech Business Center
          <br />
          Noida, Uttar Pradesh - 201301
          <br />
          India
        </p>

        <h3>🕒 Working Hours</h3>
        <p>
          Monday - Saturday
          <br />
          9:00 AM - 8:00 PM
        </p>

        <h3>🌐 Website</h3>
        <p>www.stayfinder.com</p>
      </div>
    </>
  );
}

export default Contact;