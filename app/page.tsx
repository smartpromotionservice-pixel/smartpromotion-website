export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

        :root {
          --gold: #D4AF37;
          --gold-light: #E8C84A;
          --gold-dark: #B8960F;
          --dark: #1a1a1a;
          --text: #333333;
          --text-light: #666666;
          --bg: #ffffff;
          --bg-soft: #ffffff;
          --bg-card: #ffffff;
          --border: #e8e4df;
          --r-lg: 24px;
          --r-md: 16px;
          --r-sm: 8px;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          font-family: 'Outfit', sans-serif;
          color: var(--text);
          background: var(--bg);
          line-height: 1.6;
          overflow-x: hidden;
        }

        /* ─── GLOBAL CONTAINER ─── */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
        }

        @media (max-width: 900px) {
          .container { padding: 0 24px; }
        }

        /* ─── SCROLL ANIMATIONS ─── */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-section {
          opacity: 0;
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-section:nth-child(1) { animation-delay: 0s; }
        .animate-section:nth-child(2) { animation-delay: 0.1s; }
        .animate-section:nth-child(3) { animation-delay: 0.2s; }
        .animate-section:nth-child(4) { animation-delay: 0.3s; }
        .animate-section:nth-child(5) { animation-delay: 0.4s; }
        .animate-section:nth-child(6) { animation-delay: 0.5s; }
        .animate-section:nth-child(7) { animation-delay: 0.6s; }
        .animate-section:nth-child(8) { animation-delay: 0.7s; }
        .animate-section:nth-child(9) { animation-delay: 0.8s; }
        .animate-section:nth-child(10) { animation-delay: 0.9s; }
        .animate-section:nth-child(11) { animation-delay: 1.0s; }
        .animate-section:nth-child(12) { animation-delay: 1.1s; }

        /* ─── NAV ─── */
        nav {
          background: #fff;
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 18px 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--dark);
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 14px;
          font-weight: 800;
        }

        .logo span { color: var(--gold); }

        .btn-contact {
          background: transparent;
          border: 1.5px solid var(--dark);
          padding: 8px 22px;
          border-radius: var(--r-sm);
          font-family: 'Outfit', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease-in-out;
          letter-spacing: 0.02em;
        }
        .btn-contact:hover { background: var(--dark); color: #fff; }

        /* ─── HERO ─── */
        .hero {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 480px;
          align-items: center;
          padding: 60px 48px 40px;
          gap: 40px;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          right: -100px;
          top: -100px;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%);
          border-radius: 50%;
        }

        .hero-label {
          color: var(--gold);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .hero h1 {
          font-family: 'Outfit', sans-serif;
          font-size: 64px;
          font-weight: 900;
          line-height: 1.1;
          color: var(--dark);
          margin-bottom: 20px;
        }

        .hero h1 .accent { color: var(--gold); }

        .hero p {
          font-size: 15px;
          color: var(--text-light);
          max-width: 380px;
          line-height: 1.7;
        }

        .hero-image {
          display: flex;
          justify-content: flex-end;
          align-items: center;
        }

        .hero-image svg {
          max-width: 280px;
          filter: drop-shadow(0 20px 40px rgba(0,0,0,0.2));
          animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }

        /* ─── POZNAJ ─── */
        .poznaj-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px 60px;
        }

        .section-poznaj {
          background: var(--bg-soft);
          border: 1.5px solid var(--border);
          border-radius: var(--r-lg);
          padding: 50px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .section-poznaj h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .section-poznaj > div:first-child p {
          font-size: 14px;
          color: var(--text-light);
          margin-bottom: 22px;
        }

        .check-list { list-style: none; }
        .check-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          padding: 6px 0;
          color: var(--text);
        }
        .check-list li::before {
          content: '✓';
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
          color: #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .video-thumb {
          position: relative;
          border-radius: var(--r-lg);
          overflow: hidden;
          background: #e8e2da;
          aspect-ratio: 4/3;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .video-thumb svg {
          width: 100%;
          height: 100%;
          position: absolute;
          inset: 0;
          border-radius: var(--r-lg);
        }

        /* ─── PLAY BUTTON WITH PULSE GLOW ─── */
        @keyframes pulseGlow {
          0% {
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.5), 0 4px 20px rgba(0,0,0,0.15);
          }
          50% {
            box-shadow: 0 0 20px 10px rgba(212, 175, 55, 0.3), 0 4px 20px rgba(0,0,0,0.15);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.5), 0 4px 20px rgba(0,0,0,0.15);
          }
        }

        @keyframes pulseRing {
          0%   { transform: scale(1);   opacity: 0.6; }
          70%  { transform: scale(1.8); opacity: 0; }
          100% { transform: scale(1.8); opacity: 0; }
        }

        .play-btn {
          position: absolute;
          width: 54px;
          height: 54px;
          background: rgba(255,255,255,0.95);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.3s ease-in-out;
          z-index: 2;
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .play-btn:hover { transform: scale(1.1); }
        .play-btn::before {
          content: '';
          position: absolute;
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: rgba(212,175,55,0.4);
          animation: pulseRing 2s ease-out infinite;
        }
        .play-btn::after {
          content: '';
          width: 0;
          height: 0;
          border-style: solid;
          border-width: 10px 0 10px 18px;
          border-color: transparent transparent transparent var(--gold);
          margin-left: 4px;
          position: relative;
          z-index: 1;
        }

        /* ─── BENEFITS STRIP ─── */
        .benefits-strip {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          margin-bottom: 60px;
        }
        .benefits-strip-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 48px;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 40px;
          align-items: start;
        }

        .benefit-headline h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 26px;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 10px;
        }

        .benefit-headline p {
          font-size: 13px;
          color: var(--text-light);
          line-height: 1.65;
        }

        .benefit-item { 
          text-align: center; 
          padding: 0 10px;
          transition: transform 0.3s ease-in-out;
        }
        .benefit-item:hover { transform: translateY(-4px); }

        .benefit-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto 12px;
          color: var(--gold);
        }

        .benefit-icon svg { width: 48px; height: 48px; }

        .benefit-item h4 {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .benefit-item p {
          font-size: 12px;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ─── PRODUCT VERSIONS ─── */
        .section-label {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text-light);
          margin-bottom: 20px;
        }

        .product-cards-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 60px;
        }

        .product-card {
          border: 1.5px solid var(--border);
          border-radius: var(--r-lg);
          padding: 40px 50px;
          background: #fff;
          transition: box-shadow 0.3s ease-in-out, transform 0.3s ease-in-out;
        }
        .product-card:hover { 
          box-shadow: 0 8px 30px rgba(0,0,0,0.08);
          transform: translateY(-2px);
        }

        .product-card h3 {
          font-family: 'Outfit', sans-serif;
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .product-card h3 span { color: var(--gold); }

        .product-card .sub {
          font-size: 13px;
          color: var(--text-light);
          margin-bottom: 20px;
        }

        /* ─── HOW IT WORKS ─── */
        .how-it-works {
          background: var(--bg-soft);
          padding: 70px 0;
          text-align: center;
        }
        .how-it-works-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
        }

        .how-it-works h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 50px;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 20px;
        }

        .step {
          background: #fff;
          border-radius: var(--r-lg);
          padding: 24px 16px;
          border: 1px solid var(--border);
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .step:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }

        .step-num {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
          color: #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          margin: 0 auto 14px;
        }

        .step-icon {
          font-size: 26px;
          margin-bottom: 12px;
        }

        .step h4 {
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 6px;
          line-height: 1.3;
        }

        .step p {
          font-size: 11px;
          color: var(--text-light);
          line-height: 1.5;
        }

        /* ─── SHAPES ─── */
        .shapes-section {
          padding: 70px 0;
          text-align: center;
        }
        .shapes-section-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
        }

        .shapes-section h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 40px;
        }

        .shapes-grid {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .shape-item {
          background: #fff;
          border-radius: var(--r-md);
          padding: 24px 16px;
          width: auto;
          height: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 42px;
          border: 1px solid var(--border);
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
          min-width: 110px;
          min-height: 110px;
        }
        .shape-item:hover { 
          transform: translateY(-4px); 
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }

        /* ─── TOOLS ─── */
        .tools-section {
          background: var(--bg-soft);
          padding: 60px 0;
          text-align: center;
        }
        .tools-section-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
        }

        .tools-section h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .tools-section h2 span { color: var(--gold); }

        .tools-section .sub {
          font-size: 14px;
          color: var(--text-light);
          margin-bottom: 40px;
        }

        .tools-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          max-width: 700px;
          margin: 0 auto;
        }

        .tool-item {
          text-align: center;
          padding: 20px;
          transition: transform 0.3s ease-in-out;
        }
        .tool-item:hover { transform: translateY(-4px); }

        .tool-item .icon { font-size: 30px; margin-bottom: 12px; }

        .tool-item h4 {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .tool-item p {
          font-size: 12px;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ─── ZASTOSOWANIA ─── */
        .zastosowania {
          background: var(--bg-soft);
          padding: 60px 0 70px;
        }
        .zastosowania-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
        }

        .zastosowania h3 {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-light);
          margin-bottom: 32px;
        }

        .use-cases {
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          gap: 14px;
        }

        .use-case {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 28px 12px 24px;
          background: #fff;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          font-size: 13px;
          font-weight: 500;
          text-align: center;
          line-height: 1.35;
          transition: border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out, transform 0.3s ease-in-out;
          cursor: default;
        }
        .use-case:hover {
          border-color: var(--gold);
          box-shadow: 0 6px 20px rgba(212,175,55,0.12);
          transform: translateY(-3px);
        }
        .use-case .icon {
          font-size: 30px;
          line-height: 1;
        }

        /* ─── DLACZEGO ─── */
        .dlaczego {
          background: var(--bg-soft);
          padding: 60px 0;
        }
        .dlaczego-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
        }

        .dlaczego h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 24px;
        }

        .reason-list { list-style: none; }
        .reason-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 15px;
          padding: 8px 0;
          color: var(--text);
          line-height: 1.5;
          transition: transform 0.3s ease-in-out;
        }
        .reason-list li:hover { transform: translateX(4px); }

        .reason-list li::before {
          content: '→';
          color: var(--gold);
          font-weight: 700;
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* ─── CONTACT ─── */
        .contact {
          padding: 60px 0;
        }
        .contact-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 48px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        .contact h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 24px;
        }

        .contact-info { list-style: none; }
        .contact-info li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          padding: 8px 0;
          color: var(--text);
          transition: transform 0.3s ease-in-out;
        }
        .contact-info li:hover { transform: translateX(4px); }
        .contact-info li .ci { font-size: 16px; }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: #fff;
          border: 1.5px solid var(--border);
          border-radius: var(--r-lg);
          padding: 36px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 12px;
        }

        .contact-form input,
        .contact-form textarea {
          padding: 12px 16px;
          border: 1.5px solid var(--border);
          border-radius: var(--r-sm);
          font-family: 'Outfit', sans-serif;
          font-size: 13px;
          color: var(--text);
          outline: none;
          transition: border-color 0.3s ease-in-out, background 0.3s ease-in-out;
          background: var(--bg-soft);
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: var(--gold);
          background: #fff;
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: #aaa;
        }

        .contact-form textarea {
          resize: vertical;
          min-height: 100px;
        }

        .btn-send {
          background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
          color: #fff;
          border: none;
          padding: 14px 30px;
          border-radius: var(--r-sm);
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          align-self: flex-end;
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
          letter-spacing: 0.02em;
        }
        .btn-send:hover { 
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(212,175,55,0.35);
        }

        /* ─── FOOTER ─── */
        footer {
          border-top: 1px solid var(--border);
        }
        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 48px;
          text-align: center;
          font-size: 12px;
          color: var(--text-light);
        }

        /* ─── FADE IN ─── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hero-content { animation: fadeUp .7s ease both; }
        .hero-image-anim { animation: fadeUp .7s ease .15s both; }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 900px) {
          .nav-inner { padding: 16px 24px; }
          .hero {
            grid-template-columns: 1fr;
            padding: 40px 24px 30px;
          }
          .hero h1 { font-size: 36px; }
          .poznaj-wrapper { padding: 0 24px 40px; }
          .section-poznaj {
            grid-template-columns: 1fr;
            padding: 30px;
          }
          .benefits-strip-inner {
            padding: 40px 24px;
            grid-template-columns: 1fr 1fr;
          }
          .section-label { padding: 0 24px; margin-bottom: 16px; }
          .product-cards-wrapper { padding: 0 24px; margin-bottom: 40px; }
          .product-card {
            padding: 28px 24px;
          }
          .how-it-works-inner,
          .shapes-section-inner,
          .tools-section-inner,
          .zastosowania-inner,
          .dlaczego-inner,
          .contact-inner { padding: 0 24px; }
          .how-it-works { padding: 50px 0; }
          .shapes-section { padding: 50px 0; }
          .tools-section { padding: 50px 0; }
          .dlaczego { padding: 50px 0; }
          .contact { padding: 50px 0; }
          .contact-inner { grid-template-columns: 1fr; gap: 32px; }
          .contact-form { padding: 24px 20px; }
          .tools-grid { grid-template-columns: 1fr 1fr; }
          .form-row { grid-template-columns: 1fr; }
          .footer-inner { padding: 20px 24px; }

          /* Mobile: Horizontal snap-scroll for steps */
          .how-it-works-inner {
            padding: 0;
          }
          .how-it-works h2 {
            padding: 0 24px;
          }
          .steps-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 16px;
            padding: 0 24px 20px;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .steps-grid::-webkit-scrollbar { display: none; }
          .step {
            flex: 0 0 160px;
            scroll-snap-align: start;
          }

          /* Mobile: Horizontal snap-scroll for use-cases */
          .zastosowania { padding: 40px 0; }
          .zastosowania-inner { padding: 0; }
          .zastosowania h3 { padding: 0 24px; }
          .use-cases {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 12px;
            padding: 0 24px 20px;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .use-cases::-webkit-scrollbar { display: none; }
          .use-case {
            flex: 0 0 140px;
            scroll-snap-align: start;
            padding: 24px 16px 20px;
            font-size: 14px;
          }
          .use-case .icon { font-size: 32px; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <div className="logo">
            <div className="logo-icon">SP</div>
            <span>Smart</span>&nbsp;Promotion
          </div>
          <button className="btn-contact">Kontakt</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero animate-section">
        <div className="hero-content">
          <div className="hero-label">iBrelok</div>
          <h1>Zwykły gadżet.<br /><span className="accent">Niezwykłe możliwości.</span></h1>
          <p>iBrelok to inteligentny brelok NFC, który jednym zbliżeniem prowadzi klienta do Twojej oferty, strony, social mediów, wideo, kontaktu lub kampanii.</p>
        </div>
        <div className="hero-image hero-image-anim">
          <svg viewBox="0 0 280 320" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="kg" cx="50%" cy="40%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e0d8cf" />
              </radialGradient>
              <radialGradient id="rg" cx="50%" cy="40%">
                <stop offset="0%" stopColor="#f5f0e8" />
                <stop offset="100%" stopColor="#c8b08a" />
              </radialGradient>
            </defs>
            <ellipse cx="140" cy="38" rx="28" ry="28" fill="none" stroke="#b8a070" strokeWidth="8" />
            <ellipse cx="140" cy="38" rx="20" ry="20" fill="none" stroke="#d4bc90" strokeWidth="5" />
            <line x1="140" y1="66" x2="140" y2="100" stroke="#c0a870" strokeWidth="6" strokeLinecap="round" />
            <circle cx="140" cy="200" r="110" fill="url(#kg)" stroke="#d0c8be" strokeWidth="2" />
            <circle cx="140" cy="200" r="95" fill="none" stroke="#e8e0d8" strokeWidth="1.5" />
            <circle cx="140" cy="200" r="70" fill="none" stroke="url(#rg)" strokeWidth="12" />
            <text x="140" y="195" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="22" fontWeight="700" fill="#8a6820">i</text>
            <text x="155" y="195" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="22" fontWeight="700" fill="#333">Brelok</text>
            <text x="140" y="218" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="10" fill="#aaa" letterSpacing="2">NFC</text>
          </svg>
        </div>
      </section>

      {/* POZNAJ */}
      <section className="poznaj-wrapper animate-section">
        <div className="section-poznaj">
          <div>
            <h2>Poznaj iBrelok</h2>
            <p>Nowoczesny brelok NFC, który łączy branding z technologią i marketingiem cyfrowym.</p>
            <ul className="check-list">
              <li>Technologia NFC – działa natychmiast</li>
              <li>Dowolny kształt i personalizacja</li>
              <li>Wytrzymały i elegancki design</li>
              <li>Idealny do kampanii marketingowych</li>
              <li>Mierzalne efekty i nowe leady</li>
            </ul>
          </div>
          <div className="video-thumb">
            <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
              <rect width="400" height="300" fill="#f0ebe3" rx="24" />
              <circle cx="200" cy="150" r="120" fill="#e8e0d5" opacity="0.6" />
              <circle cx="200" cy="150" r="80" fill="#ddd5c8" opacity="0.5" />
              <text x="200" y="145" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="28" fontWeight="700" fill="#c0a878">iBrelok</text>
              <text x="200" y="168" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="11" fill="#aaa" letterSpacing="2">NFC</text>
            </svg>
            <div className="play-btn"></div>
          </div>
        </div>
      </section>

      {/* BENEFITS STRIP */}
      <section className="benefits-strip animate-section">
        <div className="benefits-strip-inner">
        <div className="benefit-headline">
          <h2>iBrelok zmienia sposób, w jaki marki nawiązują relacje z klientami.</h2>
          <p>To nie tylko gadżet. To narzędzie sprzedażowe, marketingowe i brandingowe, które generuje ruch, leady i realne wyniki.</p>
        </div>
        <div className="benefit-item">
          <div className="benefit-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" stroke="#D4AF37" strokeWidth="2" />
              <path d="M16 24c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
              <path d="M24 20v8M20 24h8" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
              <circle cx="32" cy="16" r="4" fill="#D4AF37" opacity=".3" />
              <path d="M30 14l4 4" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h4>Generuje ruch i leady</h4>
          <p>Klient przyciąga iBrelokowi ruch tam, gdzie chcesz.</p>
        </div>
        <div className="benefit-item">
          <div className="benefit-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="28" width="8" height="14" rx="2" fill="#D4AF37" opacity=".4" />
              <rect x="20" y="20" width="8" height="22" rx="2" fill="#D4AF37" opacity=".6" />
              <rect x="32" y="12" width="8" height="30" rx="2" fill="#D4AF37" />
              <path d="M8 26l12-8 8 6 12-14" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h4>Buduje wizerunek marki</h4>
          <p>Innowacyjny prezent – nowoczesny wizerunek Twojej firmy.</p>
        </div>
        <div className="benefit-item">
          <div className="benefit-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="16" stroke="#D4AF37" strokeWidth="2" />
              <path d="M24 14v10l6 4" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
              <path d="M36 12l4-4M38 18h4M34 8l-2 4" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="36" cy="12" r="3" fill="#D4AF37" opacity=".3" />
            </svg>
          </div>
          <h4>Mierzalne efekty</h4>
          <p>Wiesz, ilu klientów zainteresowało się Twoją ofertą i przyniosło wyniki.</p>
        </div>
        </div>
      </section>

      {/* PRODUCT VERSIONS */}
      <div className="section-label animate-section">Wersje produktu</div>

      <div className="product-cards-wrapper animate-section">
      <div className="product-card">
        <div>
          <h3>iBrelok <span>BASIC</span></h3>
          <div className="sub">1 chip NFC</div>
          <ul className="check-list">
            <li>1 aktywny link (ustawiony przez firmę)</li>
            <li>Logo firmy z obu stron</li>
            <li>Dowolny kształt i wielkość</li>
            <li>Zabezpieczenie żywicą</li>
            <li>Łańcuszek i ring metalowy</li>
          </ul>
        </div>
      </div>

      <div className="product-card">
        <div>
          <h3>iBrelok <span>DUAL</span></h3>
          <div className="sub">2 chipy NFC</div>
          <ul className="check-list">
            <li>2 aktywne linki (firma + klient)</li>
            <li>Link firmowy + link prywatny</li>
            <li>Możliwość zmiany linku przez klienta</li>
            <li>Logo firmy z jednej strony</li>
            <li>Idealny do networkingu i social media</li>
          </ul>
        </div>
      </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="how-it-works animate-section">
        <div className="how-it-works-inner">
        <h2>Jak to działa?</h2>
        <div className="steps-grid">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-icon">📱</div>
            <h4>Zbliż iBrelok do telefonu</h4>
            <p>Wystarczy jedno zbliżenie breloka NFC do smartfona.</p>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-icon">🔗</div>
            <h4>Telefon otwiera treść</h4>
            <p>Telefon automatycznie otwiera zaprogramowany link.</p>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <div className="step-icon">🎯</div>
            <h4>Klient trafia tam, gdzie chcesz</h4>
            <p>Oferta, strona, social media, formularz, wideo i wiele więcej.</p>
          </div>
          <div className="step">
            <div className="step-num">4</div>
            <div className="step-icon">👤</div>
            <h4>Klient podejmuje działanie</h4>
            <p>Śledź zainteresowanie i konwertuj ruch na leady.</p>
          </div>
          <div className="step">
            <div className="step-num">5</div>
            <div className="step-icon">📊</div>
            <h4>Mierzysz efekty</h4>
            <p>Analizuj statystyki i optymalizuj działania marketingowe.</p>
          </div>
          <div className="step">
            <div className="step-num">6</div>
            <div className="step-icon">🤝</div>
            <h4>Budujesz relacje i jakość</h4>
            <p>Bądź zawsze blisko klienta i zwiększaj sprzedaż.</p>
          </div>
        </div>
        </div>
      </section>

      {/* SHAPES */}
      <section className="shapes-section animate-section">
        <div className="shapes-section-inner">
        <h2>Dowolne kształty i wielkości</h2>
        <div className="shapes-grid">
          <div className="shape-item">⭕</div>
          <div className="shape-item">🔶</div>
          <div className="shape-item">▭</div>
          <div className="shape-item">❤️</div>
          <div className="shape-item">🏠</div>
          <div className="shape-item">🔷</div>
        </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="tools-section animate-section">
        <div className="tools-section-inner">
        <h2><span>iBrelok</span> to narzędzie, które pracuje dla Ciebie.</h2>
        <div className="tools-grid">
          <div className="tool-item">
            <div className="icon">💼</div>
            <h4>Narzędzie sprzedażowe</h4>
            <p>Prowadzi klienta bezpośrednio do oferty, promocji, kontaktu, formularza czy katalogu.</p>
          </div>
          <div className="tool-item">
            <div className="icon">📣</div>
            <h4>Narzędzie marketingowe</h4>
            <p>Zwiększa zainteresowanie ofertą, generuje ruch, nowe leady i zasięgi.</p>
          </div>
          <div className="tool-item">
            <div className="icon">🏷️</div>
            <h4>Narzędzie brandingowe</h4>
            <p>Klient ma Twoje logo przy sobie – staje się nośnikiem Twojej marki.</p>
          </div>
        </div>
        </div>
      </section>

      {/* ZASTOSOWANIA */}
      <section className="zastosowania animate-section">
        <div className="zastosowania-inner">
        <h3>Zastosowania</h3>
        <div className="use-cases">
          <div className="use-case"><span className="icon">🎪</span>Eventy<br />i targi</div>
          <div className="use-case"><span className="icon">🎓</span>Konferencje<br />i szkolenia</div>
          <div className="use-case"><span className="icon">🎁</span>Programy<br />lojalnościowe</div>
          <div className="use-case"><span className="icon">🍽️</span>Restauracje<br />i hotele</div>
          <div className="use-case"><span className="icon">🛍️</span>Sprzedaż<br />i usługi</div>
          <div className="use-case"><span className="icon">⚽</span>Kluby<br />sportowe</div>
          <div className="use-case"><span className="icon">🛒</span>E-commerce<br />i retail</div>
          <div className="use-case"><span className="icon">✦</span>I wiele<br />więcej</div>
        </div>
        </div>
      </section>

      {/* DLACZEGO */}
      <section className="dlaczego animate-section">
        <div className="dlaczego-inner">
        <h2>Dlaczego warto?</h2>
        <ul className="reason-list">
          <li>By Twój klient reklamował Twoją markę nocą i w dzień.</li>
          <li>By kampania promująca Twoją markę była mierzalna.</li>
          <li>By nie wydawałeś budżetu na gadżety, które nie przynoszą efektów.</li>
          <li>Bo każdy rozdany iBrelok może stać się nowym leadem i klientem.</li>
          <li>Bo to inwestycja marketingowa – to narzędzie, które zwiększa rozpoznawalność marki i sprzedaż.</li>
        </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact animate-section">
        <div className="contact-inner">
        <div>
          <h2>Skontaktuj się z nami</h2>
          <ul className="contact-info">
            <li><span className="ci">✉️</span> biuro@smartpromotion.pl</li>
            <li><span className="ci">📞</span> +48 123 456 789</li>
            <li><span className="ci">📍</span> Warszawa</li>
          </ul>
        </div>
        <div className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="Imię i nazwisko" />
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Firma" />
          </div>
          <textarea placeholder="Wiadomość"></textarea>
          <button className="btn-send">{'Wyślij zapytanie →'}</button>
        </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          © 2026 Smart Promotion. Wszelkie prawa zastrzeżone.
        </div>
      </footer>
    </>
  );
}
