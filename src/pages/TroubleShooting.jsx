import React from 'react';
import styles from './TroubleShooting.module.css';

const faqs = [
  {
    category: "Shopping Issue",
    topic: "Troubleshooting",
    questions: [
      {
        q: "Resolving The \"Problem With Your System Settings” Video Error",
        a: "This error typically occurs when hardware acceleration is disabled in your web browser or your graphics card drivers need updating. To fix it, go to your browser settings, search for 'Use hardware acceleration when available', toggle it on, restart your browser, and try loading the video again."
      },
      {
        q: "How to Troubleshoot Audio & Video Issues (on a Browser)",
        a: "Ensure your browser is fully updated. Try clearing your browser cache and cookies, disabling extensions or ad-blockers that might interfere with video players, or try using an incognito window. Verify your internet speed meets the minimum requirements (3+ Mbps for SD, 5+ Mbps for HD)."
      },
      {
        q: "Troubleshooting Login Issues",
        a: "If you cannot log in, first double-check that your capslock is off. You can reset your password using the 'Can't log in?' link on the Sign In page. If you are logging in via Google or Apple, ensure your browser cookies are enabled for those domains."
      },
      {
        q: "Report a Security Vulnerability",
        a: "We take safety and security very seriously. Please contact our security response team at security@eureka-ecommerce.com with details of the vulnerability. We operate a responsible disclosure policy and reward verified reports."
      },
      {
        q: "Why Won't the PDF Load?",
        a: "If order invoices or guide PDFs fail to open, verify you have a PDF reader plugin active in your browser. Alternatively, right-click the download link and select 'Save Link As...' to download and open the file locally on your system."
      }
    ]
  },
  {
    category: "Payment & Purchasing Issues",
    topic: "Purchase/Refunds",
    questions: [
      {
        q: "Purchasing on Shoes in India With UPI, Paytm & Mobile Wallets",
        a: "We support local payment options for orders in India including UPI (Google Pay, PhonePe, Paytm), local debit cards, and net banking. Select 'UPI' at checkout, enter your virtual payment address (VPA), and approve the request on your mobile device to complete payment."
      },
      {
        q: "Temporary Authorization Holds and Pending Purchases",
        a: "When a payment fails or is interrupted, your banking institution might place a temporary authorization hold on the funds. These holds are NOT actual charges and are automatically released by your bank within 3 to 7 business days."
      },
      {
        q: "Troubleshooting Payment Failures",
        a: "Verify that your billing address matches your card address exactly. Check that your card is authorized for international/online transactions. If payments continue to fail, try using an alternative payment method like UPI or PayPal."
      },
      {
        q: "How to Find Your Missing Course",
        a: "If a purchased digital product or receipt does not show up in your profile, confirm you received a confirmation email. It is possible the purchase was associated with a different email address or login method (e.g. social login vs email)."
      }
    ]
  }
];

const TroubleShooting = () => {
  const [selectedTopic, setSelectedTopic] = React.useState('Troubleshooting');
  const [expandedFaq, setExpandedFaq] = React.useState(null);

  const topicsList = [
    "Getting Started",
    "Account/Profile",
    "Troubleshooting",
    "Learning Experience",
    "Purchase/Refunds",
    "Mobile",
    "Trust & Safety"
  ];

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    setExpandedFaq(null);
  };

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  // Filter FAQs based on selected topic
  const filteredFaqs = faqs.filter(group => group.topic === selectedTopic);

  return (
    <div className={styles.troubleWrapper}>
      <div className="container">
        <h1 className={styles.title}>Troubleshooting & Support</h1>
        
        <div className={styles.layoutBody}>
          {/* Left Sidebar topic categories */}
          <aside className={styles.sidebar}>
            <h3 className={styles.sidebarHeader}>Support Topics</h3>
            {topicsList.map(topic => (
              <button
                key={topic}
                type="button"
                className={`${styles.topicBtn} ${selectedTopic === topic ? styles.topicBtnActive : ''}`}
                onClick={() => handleTopicClick(topic)}
              >
                {topic}
              </button>
            ))}
          </aside>

          {/* Right main FAQ content list */}
          <main className={styles.faqCol}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((group, groupIdx) => (
                <div key={groupIdx} className={styles.group}>
                  <h2 className={styles.groupTitle}>{group.category}</h2>
                  <div className={styles.accordionList}>
                    {group.questions.map((faq, faqIdx) => {
                      const globalIdx = `${groupIdx}-${faqIdx}`;
                      const isOpen = expandedFaq === globalIdx;
                      return (
                        <div key={faqIdx} className={`${styles.accordionItem} ${isOpen ? styles.accordionItemActive : ''}`}>
                          <button
                            type="button"
                            className={styles.accordionTrigger}
                            onClick={() => toggleFaq(globalIdx)}
                          >
                            <span>{faq.q}</span>
                            <span className={`${styles.accordionIcon} ${isOpen ? styles.accordionIconRotated : ''}`}>+</span>
                          </button>
                          {isOpen && (
                            <div className={styles.accordionContent}>
                              <p>{faq.a}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className={styles.group}>
                <h2 className={styles.groupTitle}>{selectedTopic} Issues</h2>
                <p style={{ color: '#666', fontSize: '14px' }}>
                  There are currently no articles in this section. Please check back later or contact customer support for assistance.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default TroubleShooting;
