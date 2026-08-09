import React from 'react';
import { useParams, Link } from 'react-router-dom';

const PolicyPage = () => {
  const { type } = useParams();

  const getPolicyContent = () => {
    switch (type) {
      case 'return':
        return {
          title: "Return Policy",
          content: (
            <>
              <p>We want you to love your purchase. If you're not completely satisfied, you can return or exchange eligible products within 30 days of delivery.</p>
              <h3 style={{ marginTop: '20px', marginBottom: '8px' }}>Free Member Returns</h3>
              <p>Eureka members receive free returns on all orders. Sign in to your account, search for your order under the 'View Order' tracker, and click 'Start Return' to print a prepaid shipping label.</p>
              <h3 style={{ marginTop: '20px', marginBottom: '8px' }}>Return Conditions</h3>
              <p>Items must be returned in their original packaging, unworn, and unwashed, with all original tags attached. Custom-designed items are final sale and cannot be returned unless they contain manufacturing defects.</p>
            </>
          )
        };
      case 'careers':
        return {
          title: "Careers at Eureka",
          content: (
            <>
              <p>Join a team of creators, innovators, and designers built to change the world of sportswear. We believe in high-performing teamwork, diversity, and continuous learning.</p>
              <h3 style={{ marginTop: '20px', marginBottom: '8px' }}>Current Openings</h3>
              <ul>
                <li style={{ marginBottom: '12px' }}>
                  <strong>Junior React Frontend Developer</strong><br />
                  Location: Bengaluru, India (Hybrid)<br />
                  Optimize and scale customer-facing web applications. Experience with Redux Toolkit and CSS Modules is required.
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <strong>Sportswear UX Designer</strong><br />
                  Location: New Delhi, India (On-site)<br />
                  Design user journeys and components for our mobile applications. Figma proficiency is required.
                </li>
              </ul>
            </>
          )
        };
      case 'privacy':
        return {
          title: "Privacy Policy",
          content: (
            <>
              <p>Your privacy is important to us. This Privacy Policy details how we collect, use, and secure your personal credentials when you use our website services.</p>
              <h3 style={{ marginTop: '20px', marginBottom: '8px' }}>Information We Collect</h3>
              <p>We store details such as your email address, login names, and order numbers to process checkouts and allow delivery tracking. Payment information is securely handled by our processor partners and is never stored on our servers.</p>
            </>
          )
        };
      default:
        return {
          title: "Terms and Agreements",
          content: (
            <>
              <p>By using this website, you agree to comply with our Terms of Sale, Terms of Use, and location rules. All content and layout designs remain property of Eureka, Inc.</p>
              <h3 style={{ marginTop: '20px', marginBottom: '8px' }}>Limitation of Liability</h3>
              <p>Simulated transactions are for design demonstration purposes only. No actual monetary exchange or order shipment will take place.</p>
            </>
          )
        };
    }
  };

  const policy = getPolicyContent();

  return (
    <div className="container" style={{ padding: '60px 0 80px', textAlign: 'left', fontFamily: 'var(--font-sans)', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '24px', borderBottom: '1px solid #eee', paddingBottom: '16px' }}>
        {policy.title}
      </h1>
      <div style={{ fontSize: '15px', color: '#333', lineHeight: '1.7', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {policy.content}
      </div>
      <Link to="/" className="btn-primary" style={{ marginTop: '32px' }}>
        Back to Home
      </Link>
    </div>
  );
};

export default PolicyPage;
