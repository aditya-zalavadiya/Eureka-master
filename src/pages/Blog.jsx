import React from 'react';
import styles from './TroubleShooting.module.css'; // sharing accordion card layouts

const Blog = () => {
  const blogs = [
    {
      title: "Introducing the Nike Pegasus Summer Trail Series",
      date: "August 5, 2026",
      summary: "Hit the dirt track with maximum responsiveness. The new Pegasus Summer Trail Series features React foam technology and rugged multi-directional traction patterns tailored for loose dirt.",
      category: "Product Launch"
    },
    {
      title: "How Activewear Technology Keeps You Cool in Extreme Heat",
      date: "July 28, 2026",
      summary: "Explore the engineering behind ADV Dri-FIT fabrics. By utilizing custom open-hole knitting in high-heat zones, moisture is quickly evaporated to prevent clinging.",
      category: "Innovation"
    },
    {
      title: "Our Team's Journey: Designing the Summer Collection",
      date: "July 15, 2026",
      summary: "Go behind the scenes with the Design Studio of Eureka. From selecting lightweight colorways to field-testing under hot conditions, discover the design philosophies behind our summer launch.",
      category: "Behind the Design"
    }
  ];

  return (
    <div className="container" style={{ padding: '60px 0 80px', textAlign: 'left', fontFamily: 'var(--font-sans)' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '12px' }}>Blogs By Our Team</h1>
      <p style={{ color: '#666', fontSize: '15px', marginBottom: '40px' }}>Discover stories, innovations, and activewear news from Eureka designers.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {blogs.map((post, idx) => (
          <article key={idx} style={{ borderBottom: '1px solid #e5e5e5', paddingBottom: '32px' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: '#ff6f00' }}>
              {post.category}
            </span>
            <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '8px 0 12px' }}>{post.title}</h2>
            <span style={{ fontSize: '13px', color: '#888' }}>{post.date}</span>
            <p style={{ fontSize: '15px', color: '#444', marginTop: '12px', lineHeight: '1.6' }}>{post.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
