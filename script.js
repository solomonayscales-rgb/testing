import React from 'react';

const App = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#fff', backgroundColor: '#1e2a38' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#f60', borderRadius: '50%', marginRight: '10px' }}></div>
          <h2 style={{ margin: 0 }}>Xtra Wireless</h2>
        </div>
        <button style={{ backgroundColor: 'transparent', border: 'none', color: '#f60', fontSize: '16px', cursor: 'pointer' }}>Get Started</button>
      </header>

      {/* Hero Section */}
      <section style={{ backgroundColor: '#0f172a', padding: '50px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', margin: '0 0 20px' }}>Go The <strong style={{ color: '#f60' }}>Xtra Mile</strong></h1>
        <p style={{ maxWidth: '600px', margin: '0 auto 30px', fontSize: '18px' }}>More data. More speed. More value. Experience wireless that works harder for you with coast-to-coast 5G coverage and unbeatable plans.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
          <button style={{ backgroundColor: '#f60', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '4px', cursor: 'pointer' }}>View Plans &gt;</button>
          <input type="text" placeholder="Enter zip code" style={{ padding: '12px', borderRadius: '4px', border: '1px solid #ccc', width: '200px' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: 0 }}>10M+</h3>
            <p style={{ margin: 0 }}>Happy Customers</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: 0 }}>99.9%</h3>
            <p style={{ margin: 0 }}>Network Uptime</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: 0 }}>24/7</h3>
            <p style={{ margin: 0 }}>Live Support</p>
          </div>
        </section>

      {/* Pricing Plans */}
      <section style={{ padding: '50px 20px', backgroundColor: '#fff', color: '#000' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Choose Your <strong style={{ color: '#f60' }}>Xtra</strong> Plan</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {/* Xtra Basic */}
          <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', width: '300px', backgroundColor: '#f9f9f9' }}>
            <h3 style={{ textAlign: 'center' }}>Xtra Basic</h3>
            <p style={{ fontSize: '24px', textAlign: 'center', margin: '10px 0' }}>$35<span style={{ fontSize: '16px' }}>/month</span></p>
            <ul>
              <li>Unlimited talk & test</li>
              <li>10GB high-speed 5G data</li>
              <li>Wi-Fi calling</li>
              <li>International testing</li>
              <li>Mobile hotspot (5GB)</li>
              <li>Free caller ID</li>
            </ul>
            <button style={{ backgroundColor: '#222', color: '#fff', padding: '10px', borderRadius: '4px', width: '100%', border: 'none', marginTop: '10px', cursor: 'pointer' }}>Select Plan</button>
          </div>
          {/* Xtra Plus - Most Popular */}
          <div style={{ border: '2px solid #f60', borderRadius: '8px', padding: '20px', width: '300px', backgroundColor: '#fff', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', backgroundColor: '#f60', color: '#fff', padding: '5px 10px', borderRadius: '20px', fontSize: '12px' }}>MOST POPULAR</div>
            <h3 style={{ textAlign: 'center' }}>Xtra Plus</h3>
            <p style={{ fontSize: '24px', textAlign: 'center', margin: '10px 0' }}>$55<span style={{ fontSize: '16px' }}>/month</span></p>
            <ul>
              <li>Unlimited talk, text & data</li>
              <li>Nationwide 5G coverage</li>
              <li>20GB mobile hotspot</li>
              <li>HD video streaming</li>
              <li>International roaming (select countries)</li>
              <li>Family plan discounts</li>
              <li>Free 6-month music streaming</li>
            </ul>
            <button style={{ backgroundColor: '#f60', color: '#fff', padding: '10px', borderRadius: '4px', width: '100%', border: 'none', marginTop: '10px', cursor: 'pointer' }}>Get Started Now</button>
          </div>
          {/* Xtra Max */}
          <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', width: '300px', backgroundColor: '#f9f9f9' }}>
            <h3 style={{ textAlign: 'center' }}>Xtra Max</h3>
            <p style={{ fontSize: '24px', textAlign: 'center', margin: '10px 0' }}>$85<span style={{ fontSize: '16px' }}>/month</span></p>
            <ul>
              <li>Unlimited premium 5G data</li>
              <li>Priority network access</li>
              <li>Unlimited hotspot</li>
              <li>4K video streaming</li>
              <li>Global international roaming</li>
              <li>Netflix & Spotify included</li>
              <li>Device protection plan</li>
              <li>Early upgrade options</li>
              <li>VIP customer support</li>
            </ul>
            <button style={{ backgroundColor: '#222', color: '#fff', padding: '10px', borderRadius: '4px', width: '100%', border: 'none', marginTop: '10px', cursor: 'pointer' }}>Select Plan</button>
          </div>
        </div>
        <p style={{ textAlign: 'center', marginTop: '30px' }}>Need a family plan? Save up to 40% with 4+ lines. <a href="#" style={{ color: '#f60' }}>Learn more</a></p>
      </section>

      {/* Why Choose Xtra Wireless */}
      <section style={{ padding: '50px 20px', backgroundColor: '#fff', color: '#000' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Why Choose <strong style={{ color: '#f60' }}>Xtra</strong> Wireless?</h2>
        <p style={{ maxWidth: '800px', margin: '0 auto 50px', textAlign: 'center' }}>We go the extra mile in everything we do. Experience wireless that works harder for you.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
          {/* Support */}
          <div style={{ flex: '1 1 200px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', color: '#f60', marginBottom: '10px' }}>🔧</div>
            <h4>24/7 Live Support</h4>
            <p>Real humans, instant help. Chat, call, or message us anytime. We're always here for you.</p>
          </div>
          {/* App */}
          <div style={{ flex: '1 1 200px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', color: '#f60', marginBottom: '10px' }}>📱</div>
            <h4>Xtra Wireless App</h4>
            <p>Manage your plan, check data, pay bills, and troubleshoot instantly from your phone.</p>
          </div>
          {/* Rewards */}
          <div style={{ flex: '1 1 200px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', color: '#f60', marginBottom: '10px' }}>🎁</div>
            <h4>Xtra Rewards</h4>
            <p>Earn points every month for bill credits, accessories, free upgrades, and exclusive perks.</p>
          </div>
          {/* Device Protection */}
          <div style={{ flex: '1 1 200px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', color: '#f60', marginBottom: '10px' }}>🛡️</div>
            <h4>Device Protection</h4>
            <p>Comprehensive coverage for your phone with easy replacement and extended warranty.</p>
          </div>
          {/* Hotspot */}
          <div style={{ flex: '1 1 200px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', color: '#f60', marginBottom: '10px' }}>📶</div>
            <h4>Nationwide Hotspot</h4>
            <p>Turn your phone into a mobile hotspot. Share your connection anywhere, anytime.</p>
          </div>
          {/* Roaming */}
          <div style={{ flex: '1 1 200px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', color: '#f60', marginBottom: '10px' }}>🌎</div>
            <h4>Global Roaming</h4>
            <p>Stay connected worldwide with coverage in 200+ countries. Travel without limits.</p>
          </div>
        </div>
      </section>

      {/* The Xtra Promise */}
      <section style={{ backgroundColor: '#f60', color: '#fff', padding: '50px 20px', borderRadius: '8px', margin: '50px 20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>The Xtra Promise</h2>
        <p style={{ maxWidth: '800px', margin: '0 auto 30px', textAlign: 'center' }}>No hidden fees. No contracts. No surprises. Just honest, transparent wireless service that puts you first. We're committed to giving you more — more value, more speed, more freedom.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 150px', textAlign: 'center' }}>
            <h3>30-Day Money-Back Guarantee</h3>
          </div>
          <div style={{ flex: '1 1 150px', textAlign: 'center' }}>
            <h3>No Contracts</h3>
          </div>
          <div style={{ flex: '1 1 150px', textAlign: 'center' }}>
            <h3>100% Satisfaction Guaranteed</h3>
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section style={{ padding: '50px 20px', backgroundColor: '#222', color: '#fff', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px' }}>America's Most Powerful 5G Network</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto 30px' }}>We've built the nation's fastest and most reliable 5G network. From bustling cities to remote rural areas, Xtra Wireless keeps you connected wherever life takes you.</p>
        {/* Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: 0 }}>99.9%</h3>
            <p style={{ margin: 0 }}>Network Uptime</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: 0 }}>300M+</h3>
            <p style={{ margin: 0 }}>People Covered</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: 0 }}>2,000+</h3>
            <p style={{ margin: 0 }}>Cities & Towns</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: 0 }}>Ultra-Fast</h3>
            <p style={{ margin: 0 }}>5G Speeds</p>
          </div>
        </div>
        <button style={{ marginTop: '30px', backgroundColor: '#f60', color: '#fff', padding: '15px 30px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>Check Your Coverage</button>
        {/* Placeholder for network map */}
        <div style={{ marginTop: '30px', backgroundColor: '#333', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Network Map Placeholder</div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#1e2a38', padding: '30px 20px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', color: '#ccc' }}>
        {/* Footer Links */}
        <div style={{ flex: '1 1 200px', marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '10px' }}>Cost-to-Coast Coverage</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>America's Most Powerful 5G Network</a></li>
          </ul>
        </div>
        {/* Links */}
        <div style={{ flex: '1 1 200px', marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '10px' }}>Plans</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Xtra Basic</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Xtra Plus</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Xtra Max</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Family Plans</a></li>
          </ul>
        </div>
        {/* Support */}
        <div style={{ flex: '1 1 200px', marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '10px' }}>Support</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>24/7 Live Chat</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Coverage Map</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>FAQs</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Contact Us</a></li>
          </ul>
        </div>
        {/* Company */}
        <div style={{ flex: '1 1 200px', marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '10px' }}>Company</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>About Us</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Careers</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Sustainability</a></li>
            <li><a href="#" style={{ color: '#f60', textDecoration: 'none' }}>Press</a></li>
          </ul>
        </div>
        {/* Bottom */}
        <div style={{ width: '100%', textAlign: 'center', marginTop: '20px' }}>
          <p>&copy; 2024 Xtra Wireless. All rights reserved. Your connection, your way.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;