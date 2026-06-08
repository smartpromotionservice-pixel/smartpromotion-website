'use client';

import { useState } from 'react';

// Image protection handler - prevents right-click context menu on images
const handleImageContextMenu = (e) => {
  e.preventDefault();
  return false;
};

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Proszę wypełnić wszystkie wymagane pola');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Błąd wysłania wiadomości');

      setShowSuccess(true);
      setFormData({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (err) {
      setError(err.message || 'Błąd wysłania wiadomości. Spróbuj ponownie.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        :root {
          --gold: #d2ab64;
          --gold-light: #e0c284;
          --gold-dark: #c4984e;
          --gold-bg: #F4EBDD;
          --dark: #1a1a1a;
          --text: #242424;
          --text-light: #666666;
          --bg: #FBFBFD;
          --bg-soft: #FBFBFD;
          --bg-card: #FFFFFF;
          --border: #e8e4df;
          --r-lg: 24px;
          --r-md: 16px;
          --r-sm: 8px;
        }

        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        body {
          font-family: 'Inter', sans-serif;
          color: var(--text);
          background: var(--bg);
          line-height: 1.6;
          overflow-x: hidden;
          word-break: break-word;
          overflow-wrap: break-word;
          font-weight: 400;
        }

        /* ─── GLOBAL CONTAINER ─── */
        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 54px;
        }

        @media (max-width: 900px) {
          .container { padding: 0 27px; }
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
          background: var(--bg);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
          position: relative;
          z-index: 100;
        }
        .nav-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px 54px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 9px;
          font-family: 'Inter', sans-serif;
          font-size: 17px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--dark);
        }

        .logo-image {
          height: auto;
          width: auto;
          display: block;
        }

        @media (min-width: 768px) {
          .logo-image {
            height: 44px;
          }
        }

        @media (max-width: 767px) {
          .logo-image {
            height: 52.8px;
          }
        }

        .btn-contact {
          background: transparent;
          border: 1.5px solid #D2AB64;
          padding: 9px 25px;
          border-radius: var(--r-sm);
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease-in-out;
          letter-spacing: 0.02em;
          color: #D2AB64;
        }
        .btn-contact:hover { 
          background: #D2AB64; 
          color: #fff;
          border-color: #D2AB64;
        }

        /* ─── HERO ─── */
        .hero {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          min-height: auto;
          padding: 28px 54px 24px;
          gap: 64px;
          position: relative;
          overflow: visible;
        }

        .hero::before {
          content: '';
          position: absolute;
          right: -100px;
          top: -100px;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(210,171,100,0.08) 0%, transparent 70%);
          border-radius: 50%;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0;
          position: relative;
          z-index: 1;
          width: 100%;
        }

  .hero-label {
  font-size: 36px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--dark);
  margin-bottom: 48px;
  letter-spacing: -0.01em;
  max-width: 650px;
  text-align: left;
  padding-left: 28px;
  }
  
  .hero-label .accent-text {
    color: var(--gold);
    font-weight: 700;
  }
  
  .hero-description {
  font-size: 18px;
  font-weight: 400;
  line-height: 1.7;
  color: var(--text-light);
  margin-bottom: 8px;
  letter-spacing: 0em;
  max-width: 100%;
  text-align: left;
  padding-left: 28px;
  }
  
  .hero-statement {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--dark);
  margin-top: 12px;
  text-align: left;
  padding-left: 28px;
  }
  
  .hero-statement .accent-text {
    font-size: 28px;
    color: var(--dark);
    font-weight: 700;
  }
  
  .hero-statement .gold-text {
    font-size: 28px;
    color: #d2ab64;
    font-weight: 700;
  }
  
  .hero h1 {
  font-family: 'Inter', sans-serif;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0em;
  color: var(--dark);
  margin-bottom: 0;
  margin-top: 0;
  padding: 0;
  text-align: center;
  }
  
  .hero h1 .accent {
  color: var(--gold);
  font-weight: 900;
  font-size: 34px;
  display: block;
  margin-top: 20px;
  line-height: 1.3;
  letter-spacing: -0.01em;
  }

        .hero p {
          font-size: 17px;
          color: var(--text-light);
          max-width: 600px;
          line-height: 1.7;
          word-break: break-word;
          overflow-wrap: break-word;
          text-align: center;
        }

        .hero-image {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 500px;
          background: transparent;
          border: none;
          border-radius: 0;
          backdrop-filter: none;
          position: relative;
          overflow: visible;
        }

        .hero-image::before {
          display: none;
        }

        .hero-image img {
          max-width: 55%;
          height: auto;
          filter: drop-shadow(0 50px 170px rgba(0,0,0,0.07));
          animation: float 4s ease-in-out infinite;
          position: relative;
          z-index: 10;
          transform: rotate(12deg) translateY(-34px);
          margin-left: 60px;
        }

        .hero-image svg {
          max-width: 100%;
          height: auto;
          filter: drop-shadow(0 20px 40px rgba(0,0,0,0.08));
          animation: float 4s ease-in-out infinite;
          position: relative;
          z-index: 1;
        }

        @keyframes float {
          0%, 100% { transform: rotate(12deg) translateY(-40px); }
          50% { transform: rotate(12deg) translateY(-102px); }
        }

        @keyframes subtleHoverFloat {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(16px); }
        }

        /* ─── POZNAJ ─── */
        .poznaj-wrapper {
          max-width: 1400px;
          margin: 0 auto;
          padding: 46px 54px 46px;
        }

        .section-poznaj {
          background: var(--bg-card);
          border: 1.5px solid var(--border);
          border-radius: var(--r-lg);
          padding: 56px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 0;
          align-items: start;
          width: 100%;
        }
        
        .section-poznaj h2 {
          font-family: 'Inter', sans-serif;
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 16px;
          line-height: 1.4;
        }
        
        .section-poznaj > div:first-child p {
          font-size: 16px;
          color: var(--text-light);
          margin-bottom: 28px;
          line-height: 1.6;
        }
        
        .section-poznaj > div {
          width: 100%;
        }

        .section-poznaj h2 {
          font-family: 'Inter', sans-serif;
          font-size: 31px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .section-poznaj > div:first-child p {
          font-size: 16px;
          color: var(--text-light);
          margin-bottom: 25px;
        }

        .check-list { 
          list-style: none;
        }
        
        .check-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 14px;
          font-size: 15px;
          line-height: 1.5;
          color: var(--text);
        }
        
        .check-list li:last-child {
          margin-bottom: 0;
        }
        .check-list li::before {
          content: '';
          width: 18px;
          height: 18px;
          background: transparent;
          border: 1.5px solid var(--gold);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .video-thumb {
          position: relative;
          border-radius: var(--r-lg);
          overflow: hidden;
          background: #e8e2da;
          aspect-ratio: 16/9;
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
          background: rgba(210,171,100,0.4);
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
          margin-bottom: 0;
        }
        .benefits-strip-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 46px 54px;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 45px;
          align-items: center;
        }

        .benefit-headline h2 {
          font-family: 'Inter', sans-serif;
          font-size: 29px;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 11px;
          padding-left: 28px;
        }

        .benefit-headline p {
          font-size: 15px;
          color: var(--text-light);
          line-height: 1.65;
          padding-left: 28px;
        }

        .benefit-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
        }

        .benefit-icon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
        }
        .benefit-item:hover { transform: translateY(-4px); }

        .benefit-icon {
          width: 54px;
          height: 54px;
          margin: 0 auto 14px;
          color: var(--gold);
        }

        .benefit-icon svg { width: 54px; height: 54px; }

        .benefit-item h4 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 7px;
        }

        .benefit-item p {
          font-size: 14px;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ─── PRODUCT VERSIONS ─── */
        .section-label {
          max-width: 1400px;
          margin: 0 auto;
          padding: 46px 54px 0 54px;
          font-size: 31px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text);
          margin-bottom: 32px;
          text-align: left;
          margin-top: 0;
          padding-left: calc(54px + 28px);
        }

        .product-cards-wrapper {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 54px 46px 54px;
          display: flex;
          flex-direction: column;
          gap: 22px;
          margin-bottom: 0;
        }

        .product-card {
          border: 1.5px solid var(--border);
          border-radius: var(--r-lg);
          padding: 32px 36px;
          background: var(--bg-card);
          background-image: linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(200,200,200,0.13) 35%, rgba(200,200,200,0.13) 100%);
          background-position: 100% 0;
          background-repeat: no-repeat;
          transition: box-shadow 0.3s ease-in-out, transform 0.3s ease-in-out;
          display: flex;
          flex-direction: column;
          gap: 22px;
          height: 100%;
          overflow: hidden;
        }
        
        .product-card:hover { 
          box-shadow: 0 8px 30px rgba(0,0,0,0.08);
          transform: translateY(-2px);
        }

        .product-card h3 {
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 8px;
          color: var(--text);
          line-height: 1.3;
          padding-left: 20px;
        }

        .product-card .sub {
          font-size: 14px;
          color: var(--text-light);
          font-weight: 600;
          margin-bottom: 20px;
          padding-left: 20px;
        }

        .product-card ul {
          list-style: none;
          padding-left: 20px;
        }

        .product-card li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          padding: 5px 0;
          color: var(--text);
          line-height: 1.5;
        }

        .product-card h3 span { color: var(--gold); }

        .product-card .sub {
          font-size: 15px;
          color: var(--text-light);
          margin-bottom: 22px;
        }

        /* ─── HOW IT WORKS ─── */
        .how-it-works {
          background: var(--bg);
          padding: 46px 0;
          text-align: center;
          margin-bottom: 0;
        }
        .how-it-works-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 54px;
        }

        .how-it-works h2 {
          font-size: 31px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text);
          margin-bottom: 32px;
          text-align: left;
          padding: 0;
          margin-top: 0;
          font-family: 'Inter', sans-serif;
          padding-left: 28px;
          max-width: calc(100% - 28px);
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }

        .step {
          background: var(--bg-card);
          border-radius: var(--r-lg);
          padding: 39px 20px 16px 20px;
          border: 1.5px solid var(--border);
          transition: all 0.3s ease-in-out;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;
          text-align: center;
          gap: 0;
          min-height: 340px;
          position: relative;
        }
        
        .step:hover { 
          border-color: var(--gold);
          box-shadow: 0 12px 32px rgba(210,171,100,0.15);
          transform: translateY(-4px);
        }

        .step-num {
          width: auto;
          height: auto;
          border: none;
          border-radius: 0;
          display: inline;
          align-items: flex-start;
          justify-content: flex-start;
          font-size: 16px;
          font-weight: 700;
          color: var(--gold);
          margin: 0;
          flex-shrink: 0;
          position: absolute;
          top: 12px;
          left: 16px;
          background: transparent;
          line-height: 1;
        }

        .step-icon {
          font-size: 44px;
          line-height: 1;
          margin-top: 6px;
          margin-bottom: 21px;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 68px;
          width: 68px;
          margin-left: auto;
          margin-right: auto;
        }

        .step-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .step h4 {
          font-size: 17px;
          font-weight: 700;
          margin-bottom: 14px;
          line-height: 1.4;
          text-align: center;
          color: var(--dark);
          margin-top: 0;
        }

        .step p {
          font-size: 15px;
          color: var(--text-light);
          line-height: 1.6;
          text-align: center;
          font-weight: 400;
          margin: 0;
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 900px) {
          .step {
            min-height: 370px;
            gap: 10px;
          }

          .step-icon {
            height: 120px;
            width: 120px;
            margin-bottom: 4px;
          }

          .step h4 {
            margin-bottom: 4px;
            margin-top: 2px;
          }

          .steps-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }

        /* ─── SHAPES ─── */
        .shapes-section {
          background: var(--bg-soft);
          padding: 48px 0;
          text-align: center;
          margin-bottom: 0;
        }
        .shapes-section-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 54px;
        }

        .shapes-section h2 {
          font-size: 31px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text);
          margin-bottom: 32px;
          text-align: left;
          padding: 0;
          margin-top: 0;
          font-family: 'Inter', sans-serif;
          padding-left: 28px;
          max-width: calc(100% - 28px);
        }

        .shapes-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 22px;
        }

        .shape-item {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0.15) 0%, transparent 25%), #fff;
          border-radius: var(--r-lg);
          padding: 0 20px 20px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          border: 1px solid var(--border);
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
          min-height: 216px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03), 0 4px 12px rgba(0, 0, 0, 0.02);
        }
        
        .shape-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(248, 248, 248, 0.4) 40%, rgba(248, 248, 248, 0.95) 100%);
          pointer-events: none;
          border-radius: 0 0 var(--r-lg) var(--r-lg);
        }
        .shape-item:hover { 
          transform: translateY(-6px); 
          box-shadow: 0 12px 32px rgba(0,0,0,0.12);
        }

        .keychain-image {
          width: 130px;
          height: auto;
          display: block;
          margin: 0;
        }

        /* ─── TOOLS ─── */
        .tools-strip {
          margin-bottom: 0;
        }
        .tools-strip-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 46px 54px;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 45px;
          align-items: start;
        }

        .tools-headline {
          align-self: center;
        }

        .tools-headline h2 {
          font-family: 'Inter', sans-serif;
          font-size: 31px;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 11px;
          padding-left: 28px;
        }

        .tool-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
          transition: transform 250ms ease;
        }
        .tool-item:hover { transform: translateY(-4px); }

        .tool-icon {
          width: 52px;
          height: 52px;
          margin: 0 auto 16px;
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tool-icon img {
          width: 52px;
          height: 52px;
        }

        .tool-item h4 {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 8px 0;
          line-height: 1.3;
        }

        .tool-item p {
          font-size: 14px;
          color: var(--text-light);
          line-height: 1.6;
          margin: 0;
        }

        /* ─── ZASTOSOWANIA ─── */
        .zastosowania {
          background: var(--bg-soft);
          padding: 46px 0;
          margin-bottom: 0;
        }
        .zastosowania-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 54px;
        }

        .zastosowania h3 {
          font-size: 31px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text);
          margin-bottom: 32px;
          text-align: left;
          padding: 0;
          margin-top: 0;
          font-family: 'Inter', sans-serif;
          padding-left: 28px;
          max-width: calc(100% - 28px);
        }

        .use-cases {
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          gap: 16px;
        }

        .use-case {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 11px;
          padding: 31px 14px 27px;
          background: var(--bg-card);
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          font-size: 15px;
          font-weight: 500;
          text-align: center;
          line-height: 1.35;
          transition: border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out, transform 0.3s ease-in-out;
          cursor: default;
        }
        .use-case:hover {
          border-color: var(--gold);
          box-shadow: 0 6px 20px rgba(210,171,100,0.12);
          transform: translateY(-3px);
        }
        .use-case .icon {
          font-size: 34px;
          line-height: 1;
        }

        .use-case-icon {
          width: 46px;
          height: 46px;
          display: block;
          object-fit: contain;
        }

        /* ─── DLACZEGO ─── */
        .dlaczego {
          background: var(--bg-soft);
          padding: 46px 0;
          margin-bottom: 0;
        }
        .dlaczego-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 54px;
        }

        .dlaczego h2 {
          font-size: 31px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text);
          margin-bottom: 5px;
          text-align: left;
          padding: 0 0 0 28px;
          margin-top: 0;
          font-family: 'Inter', sans-serif;
        }

        .reason-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0;
          max-width: 100%;
          counter-reset: item;
          padding-left: 0;
          margin-top: 24px;
        }
        
        .reason-list li {
          display: flex;
          gap: 0;
          align-items: flex-start;
          padding: 24px 0 24px 28px;
          background: transparent;
          border-radius: 0;
          border: none;
          border-bottom: 1px solid var(--border);
          text-align: left;
          line-height: 1.6;
          cursor: default;
          color: var(--text);
          counter-increment: item;
          position: relative;
          transition: opacity 250ms ease-out;
          flex-direction: column;
        }
        
        .reason-list li:last-child {
          border-bottom: none;
        }
        
        .reason-list li::before {
          content: '';
          display: none;
        }

        .reason-list li:hover::before {
          transform: none;
        }

        .reason-list li:hover {
          opacity: 1;
        }

        .reason-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
          transition: opacity 250ms ease-out;
        }

        .reason-list li:hover .reason-content {
          opacity: 1;
        }

        .reason-title {
          font-size: 19px;
          font-weight: 700;
          color: var(--dark);
          line-height: 1.4;
          letter-spacing: normal;
          font-family: inherit;
          word-break: break-word;
        }
        
        .reason-description {
          color: var(--text-light);
          font-weight: 400;
          font-size: 17px;
          line-height: 1.6;
          letter-spacing: normal;
          font-family: inherit;
        }
        
        .reason-list li:hover {
          border-color: var(--border);
          box-shadow: none;
          transform: none;
        }

        /* ─── CONTACT ─── */
        .contact {
          padding: 46px 0;
          margin-bottom: 0;
        }
        .contact-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 54px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
          grid-template-rows: auto 1fr;
        }

        .contact-inner > h2 {
          grid-column: 1 / -1;
          grid-row: 1;
        }

        .contact-inner > div:first-of-type {
          grid-column: 1;
          grid-row: 2;
        }

        .contact-inner > .contact-form {
          grid-column: 2;
          grid-row: 2;
        }

        .contact h2 {
          font-family: 'Inter', sans-serif;
          font-size: 38px;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 24px;
          letter-spacing: 0.06em;
          text-align: left;
          color: var(--text);
          padding-left: 28px !important;
          display: block;
        }

        @media (min-width: 901px) {
          .contact-inner {
            display: grid !important;
            grid-template-columns: 1fr 1.78fr !important;
            column-gap: 68px !important;
            row-gap: 12px !important;
            align-items: start !important;
            grid-template-rows: auto 1fr !important;
            padding-left: 28px !important;
          }

          .contact h2 {
            padding-left: 0 !important;
            grid-column: 1 / 2 !important;
            grid-row: 1 !important;
            width: auto !important;
            margin-left: 0 !important;
            margin-bottom: 8px !important;
          }

          .contact-inner > div:first-of-type {
            grid-column: 1 !important;
            grid-row: 2 !important;
            padding-left: 0 !important;
          }

          .contact-inner > .contact-form {
            grid-column: 2 !important;
            grid-row: 1 / 3 !important;
          }
        }

        .contact-info { list-style: none; padding: 0 0 0 28px; }
        .contact-info li {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 18px;
          font-weight: 400;
          line-height: 1.6;
          padding: 6px 0;
          color: var(--text);
          transition: transform 0.3s ease-in-out;
        }
        .contact-info li:hover { transform: translateX(4px); }
        .contact-info li .ci { font-size: 18px; }

        .contact-icon {
          width: 24px;
          height: 24px;
          display: inline-block;
          margin-right: 8px;
          vertical-align: middle;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          background: #fff;
          border: 1.5px solid var(--border);
          border-radius: var(--r-lg);
          padding: 48px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 18px;
        }

        .contact-form {
          background: #fff;
          border: 1.5px solid var(--border);
          border-radius: var(--r-lg);
          padding: 48px;
          max-width: 100%;
        }

        .contact-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 18px;
        }

        .contact-form-grid textarea {
          grid-column: 1 / -1;
        }

        .contact-form-grid .btn-send {
          grid-column: 1 / -1;
        }

        .contact-form input,
        .contact-form textarea {
          padding: 18px 22px;
          border: 1.5px solid var(--border);
          border-radius: var(--r-md);
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 1.5;
          color: var(--text);
          outline: none;
          transition: border-color 0.3s ease-in-out, background 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
          background: var(--bg-soft);
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: var(--gold);
          background: #fff;
          box-shadow: 0 0 0 3px rgba(210,171,100,0.1);
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: #888;
        }

        .contact-form textarea {
          resize: vertical;
          min-height: 160px;
          grid-column: 1 / -1;
        }

        .btn-send {
          background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
          color: #fff;
          border: none;
          padding: 20px 0;
          width: 100%;
          border-radius: var(--r-md);
          font-family: 'Inter', sans-serif;
          font-size: 17px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
          letter-spacing: 0.02em;
          margin-top: 8px;
        }
        .btn-send:hover { 
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(210,171,100,0.4);
        }

        /* ─── FOOTER ���── */
        footer {
          background: var(--bg);
        }
        .footer-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 22px 54px;
          text-align: center;
          font-size: 14px;
          color: var(--text-light);
        }

        /* ─── FADE IN ─── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hero-content { animation: fadeUp .7s ease both; }
        .hero-image-anim { animation: fadeUp .7s ease .15s both; }

        /* ─��─ RESPONSIVE ──��� */
        @media (max-width: 900px) {
          .nav-inner { padding: 16px 24px; }
          .hero {
            grid-template-columns: 1fr;
            gap: 40px;
            padding: 40px 24px 36px;
          }
          .hero-image {
            height: 350px;
          }
          .hero-label {
            font-size: 28px;
            line-height: 1.2;
            max-width: 100%;
            margin-bottom: 12px;
          }
          .hero-description {
            font-size: 16px;
            max-width: 100%;
            margin-bottom: 6px;
          }
          .hero-statement {
            font-size: 22px;
            max-width: 100%;
            margin-top: 6px;
          }
          .hero h1 { font-size: 36px; }
          .poznaj-wrapper { padding: 44px 24px 44px; }
          .section-poznaj {
            grid-template-columns: 1fr;
            padding: 30px;
          }
          .benefits-strip-inner {
            padding: 44px 24px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 56px;
            align-items: center;
          }
          .tools-strip-inner {
            padding: 44px 24px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 56px;
            align-items: center;
          }
          .section-label { padding: 48px 24px 0 24px; margin-bottom: 16px; }
          .product-cards-wrapper { padding: 0 24px 44px 24px; margin-bottom: 0; }
          .product-card {
            padding: 28px 24px;
          }
          .how-it-works { padding: 44px 0; }
          .how-it-works-inner,
          .shapes-section-inner,
          .tools-section-inner,
          .zastosowania-inner,
          .dlaczego-inner,
          .contact-inner { padding: 0 24px; }
          .shapes-section { padding: 44px 0; }
          .tools-section { padding: 44px 0; }
          .tools-grid { grid-template-columns: 1fr 1fr; }
          .tool-item .icon {
            height: 120px;
            width: 120px;
          }
          .zastosowania { padding: 48px 0; }
          .dlaczego { padding: 48px 0; }
          .contact { padding: 48px 0; }
          .form-row { grid-template-columns: 1fr; }
          .contact-form-grid {
            grid-template-columns: 1fr !important;
          }
          .contact-form-grid textarea {
            grid-column: 1 !important;
          }
          .contact-form-grid .btn-send {
            grid-column: 1 !important;
          }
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
            flex: 0 0 220px;
            scroll-snap-align: start;
            min-height: auto;
          }

          /* Mobile: Horizontal snap-scroll for use-cases */
          .zastosowania { padding: 40px 0; }
          .zastosowania-inner { padding: 0; }
          .zastosowania h3 { padding: 0 24px; }
          .dlaczego h2 { padding-left: 0; max-width: 100%; }
          .reason-list li { padding: 24px 0 24px 0; }
          .contact h2 { padding-left: 0 !important; }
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
          .use-case-icon { width: 43px; height: 43px; }
        }

        /* ─── DESKTOP: min-width 901px ─── */
        @media (min-width: 901px) {
          .dlaczego h2 {
            padding: 0 0 0 28px !important;
          }
          .reason-list li {
            padding: 24px 0 24px 28px !important;
          }
          .contact h2 {
            padding: 0 0 0 54px !important;
          }
          .contact-info {
            padding-left: 54px !important;
          }
          .contact-info li {
            padding: 4.2px 0 !important;
          }
        }

        /* ─── MOBILE: max-width 768px ─── */
        @media (max-width: 768px) {
          .container { padding: 0 20px; }
          .basic-product-image { width: 54.4% !important; }
          
          /* Nav */
          .logo {
            font-size: 13px;
            gap: 6px;
          }
          .logo-image {
            height: auto;
            width: auto;
            object-fit: contain;
            display: block;
          }
          @media (max-width: 767px) {
            .logo-image {
              height: 38.4px;
            }
          }
          @media (min-width: 768px) {
            .logo-image {
              height: 32px;
            }
          }
          .btn-contact {
            padding: 8px 16px;
            font-size: 14px;
            white-space: nowrap;
          }
          
          /* Hero */
          .hero {
            grid-template-columns: 1fr;
            padding: 32px 20px 28px;
            gap: 28px;
          }
          .hero-label {
            font-size: 32px;
            max-width: 100%;
            margin-bottom: 24px;
            padding-left: 0;
          }
          .hero-description {
            font-size: 15px;
            max-width: 100%;
            margin-bottom: 12px;
            padding-left: 0;
          }
          .hero-statement {
            font-size: 20px;
            max-width: 100%;
            margin-top: 8px;
            padding-left: 0;
          }
          .hero-statement .accent-text {
            font-size: 24px;
          }
          .hero-statement .gold-text {
            font-size: 24px;
          }
          .hero-image {
            display: none;
          }
          .hero::before {
            width: 400px;
            height: 400px;
            right: -150px;
            top: -50px;
          }

          /* Poznaj section */
          .poznaj-wrapper { padding: 36px 20px; }
          .section-poznaj {
            padding: 28px;
            gap: 12px;
          }
          .section-poznaj h2 {
            font-size: 26px;
          }
          .section-poznaj > div:first-child p {
            font-size: 15px;
            margin-bottom: 20px;
          }

          /* Bullet circles alignment */
          .check-list {
            list-style: none;
            padding-left: 0;
          }
          .check-list li {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            margin-bottom: 14px;
            font-size: 15px;
            line-height: 1.5;
            color: var(--text);
            padding-left: 0;
            justify-content: flex-start;
          }
          .check-list li::before {
            content: '';
            width: 18px;
            height: 18px;
            background: transparent;
            border: 1.5px solid var(--gold);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            margin-top: 2px;
          }

          /* Benefits strip - stack vertically */
          .benefits-strip {
            padding: 36px 0;
          }
          .benefits-strip-inner {
            max-width: none;
            margin: 0;
            padding: 0 20px;
            grid-template-columns: 1fr;
            gap: 28px;
            align-items: stretch;
          }
          .benefit-headline h2 {
            font-size: 26px;
            line-height: 1.3;
            padding-left: 0;
          }
          .benefit-headline p {
            font-size: 15px;
            padding-left: 0;
          }

          /* Product cards - stack vertically with text first */
          .section-label { padding: 32px 20px 12px; }
          .product-cards-wrapper {
            padding: 0 20px 36px;
            flex-direction: column;
          }
          .product-card {
            padding: 24px 20px;
            margin-bottom: 16px;
          }
          .product-card > div {
            flex-direction: column-reverse !important;
            gap: 20px !important;
          }
          .product-card h3 {
            font-size: 22px;
            margin-bottom: 8px;
          }
          .product-card > div > div:last-child {
            width: 100% !important;
            padding: 0 !important;
            max-height: none !important;
          }
          .product-card img {
            width: 100% !important;
            height: auto !important;
            max-width: 100% !important;
          }
          .product-card .check-list {
            padding-left: 0;
          }
          .product-card .check-list li {
            padding-left: 0;
            justify-content: flex-start;
          }

          /* How it works - horizontal scroll carousel */
          .how-it-works { padding: 32px 0; }
          .how-it-works-inner { padding: 0 0 0 20px; }
          .how-it-works h2 {
            padding-left: 0;
            font-size: 26px;
            margin-bottom: 20px;
          }
          .steps-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 12px;
            padding: 0 20px 16px 20px;
            scrollbar-width: none;
            -ms-overflow-style: none;
            grid-template-columns: unset;
          }
          .steps-grid::-webkit-scrollbar { display: none; }
          .step {
            flex: 0 0 200px;
            scroll-snap-align: start;
            min-height: auto;
            height: auto;
            padding: 28px 16px 16px;
          }
          .step-icon {
            height: 60px;
            width: 60px;
            margin-bottom: 12px;
          }
          .step h4 {
            font-size: 16px;
            margin-bottom: 12px;
          }
          .step p {
            font-size: 14px;
          }
          .step:first-child {
            margin-left: 20px;
          }

          /* Shapes section - horizontal scroll carousel */
          .shapes-section { padding: 32px 0; }
          .shapes-section-inner { padding: 0 0 0 20px; }
          .shapes-section h2 {
            padding-left: 0;
            font-size: 26px;
            margin-bottom: 20px;
          }
          .shapes-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 12px;
            padding: 0 20px 16px 0;
            scrollbar-width: none;
            -ms-overflow-style: none;
            grid-template-columns: unset;
          }
          .shapes-grid::-webkit-scrollbar { display: none; }
          .shape-item {
            flex: 0 0 200px;
            scroll-snap-align: start;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.15) 0%, transparent 25%), #fff;
            border-radius: var(--r-lg);
            padding: 0 16px 16px 16px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            border: 1px solid var(--border);
            transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
            min-height: 200px;
            overflow: hidden;
            position: relative;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03), 0 4px 12px rgba(0, 0, 0, 0.02);
          }
          .shape-item::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 60px;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(248, 248, 248, 0.4) 40%, rgba(248, 248, 248, 0.95) 100%);
            pointer-events: none;
            border-radius: 0 0 var(--r-lg) var(--r-lg);
          }
          .shape-item:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
          }
          .shape-item:first-child {
            margin-left: 20px;
          }
          .keychain-image {
            width: 130px;
            height: auto;
            display: block;
            margin: 0;
          }

          /* Tools section */
          .tools-strip {
            padding: 32px 0;
          }
          .tools-strip-inner {
            padding: 0 20px;
            grid-template-columns: 1fr;
            gap: 28px;
            align-items: start;
          }
          .tools-headline h2 {
            font-size: 26px;
            padding-left: 0;
          }
          .tools-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 16px;
          }
          .tool-item {
            text-align: center;
          }
          .tool-icon {
            width: 48px;
            height: 48px;
            margin-bottom: 12px;
          }
          .tool-icon img {
            width: 48px;
            height: 48px;
          }
          .tool-item h4 {
            font-size: 15px;
            margin-bottom: 6px;
          }
          .tool-item p {
            font-size: 13px;
          }

          /* Zastosowania section - horizontal scroll carousel */
          .zastosowania { padding: 32px 0; }
          .zastosowania-inner { padding: 0 20px 0 20px; }
          .zastosowania h3 {
            padding: 0;
            font-size: 26px;
            margin-bottom: 20px;
          }
          .use-cases {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 10px;
            padding: 0 20px 16px 0;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .use-cases::-webkit-scrollbar { display: none; }
          .use-case {
            flex: 0 0 160px;
            scroll-snap-align: start;
            padding: 20px 12px;
            font-size: 13px;
            text-align: center;
          }
          .use-case .icon { font-size: 28px; }
          .use-case-icon { width: 43px; height: 43px; }
          .use-case:first-child {
            margin-left: 20px;
          }

          /* Dlaczego section */
          .dlaczego { padding: 32px 0; }
          .dlaczego-inner { padding: 0 20px 0 20px; }
          .dlaczego h2 {
            padding-left: 0;
            font-size: 26px;
            margin-bottom: 20px;
          }
        }
          .reason-list {
            padding-left: 0;
            margin-left: 0;
            width: 100%;
            gap: 0;
          }
          .reason-list li {
            padding: 20px 0;
            margin-left: 0;
            padding-left: 0;
            border-left: none;
            border-right: none;
          }
          .reason-title {
            font-size: 16px;
            text-align: left;
          }
          .reason-description {
            font-size: 14px;
            text-align: left;
          }
          .reason-content {
            padding-left: 0;
            margin-left: 0;
          }

          /* Contact section */
          .contact { padding: 32px 0; }
          .contact-inner {
            padding: 0 20px;
            display: flex;
            flex-direction: column;
            gap: 28px;
          }
          .contact h2 {
            font-size: 26px;
            margin-bottom: 19.2px;
            padding-left: 0;
            text-align: left;
          }
          .contact-info {
            padding-left: 0;
            text-align: left;
            margin-bottom: 0;
            list-style: none;
          }
          .contact-info li {
            justify-content: flex-start;
            font-size: 14px;
            margin-bottom: 8.4px;
            align-items: center;
          }
          .contact-form {
            width: 100%;
            background: #fff;
            border: 1.5px solid var(--border);
            border-radius: var(--r-lg);
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }
          .form-row {
            display: grid;
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .contact-form input,
          .contact-form textarea {
            padding: 14px 16px;
            font-size: 16px;
            width: 100%;
            border: 1.5px solid var(--border);
            border-radius: var(--r-md);
            font-family: 'Inter', sans-serif;
            line-height: 1.5;
            color: var(--text);
            outline: none;
            transition: border-color 0.3s ease-in-out, background 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
            background: var(--bg-soft);
            box-sizing: border-box;
          }
          .contact-form input:focus,
          .contact-form textarea:focus {
            border-color: var(--gold);
            background: #fff;
            box-shadow: 0 0 0 3px rgba(210,171,100,0.1);
          }
          .contact-form input::placeholder,
          .contact-form textarea::placeholder {
            color: #888;
          }
          .contact-form textarea {
            min-height: 140px;
            resize: vertical;
            grid-column: 1 / -1;
          }
          .btn-send {
            padding: 14px 20px;
            font-size: 15px;
            width: 100%;
            background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
            color: #fff;
            border: none;
            border-radius: var(--r-md);
            cursor: pointer;
            font-weight: 600;
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
          }
          .btn-send:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(210,171,100,0.2);
          }
          .btn-send:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          /* Footer */
          .footer-inner { padding: 16px 20px; }
        }

        /* ─── MOBILE: max-width 480px (Small Mobile) ─── */
        @media (max-width: 480px) {
          .container { padding: 0 16px; }
          
          /* Hero */
          .hero {
            padding: 24px 16px 20px;
            gap: 20px;
          }
          .hero-label {
            font-size: 28px;
            margin-bottom: 16px;
          }
          .hero-description {
            font-size: 14px;
            margin-bottom: 8px;
          }
          .hero-statement {
            font-size: 18px;
            margin-top: 4px;
          }
          .hero-statement .accent-text {
            font-size: 20px;
          }
          .hero-statement .gold-text {
            font-size: 20px;
          }
          .hero-image {
            display: none;
          }
          .hero::before {
            width: 300px;
            height: 300px;
            right: -120px;
            top: 0;
            background: radial-gradient(circle, rgba(210,171,100,0.05) 0%, transparent 70%);
          }

          /* Nav */
          .nav-inner { padding: 12px 16px; }
          .logo {
            font-size: 11px;
            gap: 4px;
          }
          .logo-image {
            height: auto;
            width: auto;
            object-fit: contain;
            display: block;
          }
          @media (max-width: 767px) {
            .logo-image {
              height: 33.6px;
            }
          }
          @media (min-width: 768px) {
            .logo-image {
              height: 28px;
            }
          }
          }
          .btn-contact {
            padding: 8px 12px;
            font-size: 12px;
            white-space: nowrap;
          }

          /* Poznaj section */
          .poznaj-wrapper { padding: 24px 16px; }
          .section-poznaj {
            padding: 20px;
            border-radius: 16px;
          }
          .section-poznaj h2 {
            font-size: 22px;
          }
          .section-poznaj > div:first-child p {
            font-size: 14px;
            margin-bottom: 16px;
            line-height: 1.5;
          }
          .check-list li {
            font-size: 13px;
            padding-left: 0;
            margin-bottom: 8px;
            padding: 0;
            justify-content: flex-start;
          }

          /* Benefits strip */
          .benefits-strip { padding: 24px 0; }
          .benefits-strip-inner {
            max-width: none;
            margin: 0;
            padding: 0 16px;
          }
          .benefit-headline h2 {
            font-size: 22px;
            line-height: 1.3;
            margin-bottom: 16px;
            padding-left: 0;
          }
          .benefit-headline p {
            font-size: 14px;
            padding-left: 0;
          }
          .benefit-item {
            padding: 16px;
            gap: 12px;
          }
          .benefit-icon {
            width: 48px;
            height: 48px;
          }
          .benefit-item h4 {
            font-size: 15px;
          }
          .benefit-item p {
            font-size: 13px;
          }

          /* Product cards */
          .section-label { 
            padding: 24px 16px 8px;
            font-size: 18px;
          }
          .product-cards-wrapper {
            padding: 0 16px 24px;
          }
          .product-card {
            padding: 20px 16px;
            margin-bottom: 12px;
            border-radius: 16px;
          }
          .product-card h3 {
            font-size: 20px;
          }
          .product-card h3 span {
            font-size: 20px;
          }
          .product-card .sub {
            font-size: 13px;
            margin-bottom: 12px;
          }
          .product-card .check-list li {
            font-size: 13px;
            line-height: 1.5;
            padding-left: 0;
            padding: 0;
            justify-content: flex-start;
          }

          /* How it works */
          .how-it-works { padding: 24px 0; }
          .how-it-works-inner { padding: 0 0 0 16px; }
          .how-it-works h2 {
            padding-left: 0;
            font-size: 22px;
            margin-bottom: 16px;
          }
          .steps-grid {
            gap: 10px;
            padding: 0 16px 12px 16px;
          }
          .step {
            flex: 0 0 180px;
            padding: 20px 12px 12px;
            border-radius: 16px;
          }
          .step-num {
            font-size: 14px;
          }
          .step-icon {
            height: 52px;
            width: 52px;
            margin-bottom: 8px;
          }
          .step h4 {
            font-size: 14px;
            margin-bottom: 8px;
          }
          .step p {
            font-size: 12px;
            line-height: 1.4;
          }
          .steps-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 12px;
            padding: 0 20px 16px 0;
            scrollbar-width: none;
            -ms-overflow-style: none;
            grid-template-columns: unset;
          }
          .steps-grid::-webkit-scrollbar { display: none; }
          .step {
            flex: 0 0 200px;
            scroll-snap-align: start;
            min-height: auto;
            height: auto;
            padding: 28px 16px 16px;
          }
          .step-icon {
            height: 60px;
            width: 60px;
            margin-bottom: 12px;
          }
          .step h4 {
            font-size: 16px;
            margin-bottom: 12px;
          }
          .step p {
            font-size: 14px;
          }
          .steps-grid {
            gap: 10px;
            padding: 0 16px 12px 0;
          }
          .step {
            flex: 0 0 240px;
            padding: 20px 12px 12px;
            border-radius: 16px;
          }
          .step:first-child {
            margin-left: 16px;
          }
          .step-num {
            font-size: 14px;
          }
          .step-icon {
            height: 52px;
            width: 52px;
            margin-bottom: 8px;
          }
          .step h4 {
            font-size: 14px;
            margin-bottom: 8px;
          }
          .step p {
            font-size: 12px;
          }

          /* Shapes section */
          .shapes-section { padding: 24px 0; }
          .shapes-section-inner { padding: 0 0 0 16px; }
          .shapes-section h2 {
            padding-left: 0;
            font-size: 22px;
            margin-bottom: 16px;
          }
          .shapes-grid {
            gap: 10px;
            padding: 0 16px 12px 0;
          }
          .shape-item {
            flex: 0 0 180px;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.15) 0%, transparent 25%), #fff;
            border-radius: var(--r-lg);
            padding: 0 14px 14px 14px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            border: 1px solid var(--border);
            transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
            min-height: 190px;
            overflow: hidden;
            position: relative;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03), 0 4px 12px rgba(0, 0, 0, 0.02);
          }
          .shape-item::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 60px;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(248, 248, 248, 0.4) 40%, rgba(248, 248, 248, 0.95) 100%);
            pointer-events: none;
            border-radius: 0 0 var(--r-lg) var(--r-lg);
          }
          .shape-item:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
          }
          .shape-item:first-child {
            margin-left: 16px;
          }
          .keychain-image {
            width: 106px;
            height: auto;
            display: block;
            margin: 0;
          }

          /* Tools section */
          .tools-strip { padding: 24px 0; }
          .tools-strip-inner {
            padding: 0 16px;
            grid-template-columns: 1fr;
          }
          .tools-headline h2 {
            font-size: 22px;
            padding-left: 0;
            margin-bottom: 16px;
          }
          .tools-grid {
            grid-template-columns: 1fr !important;
            gap: 12px;
          }
          .tool-item {
            padding: 12px;
          }
          .tool-icon {
            width: 40px;
            height: 40px;
            margin-bottom: 8px;
          }
          .tool-icon img {
            width: 40px;
            height: 40px;
          }
          .tool-item h4 {
            font-size: 14px;
          }
          .tool-item p {
            font-size: 12px;
          }

          /* Zastosowania section */
          .zastosowania { padding: 24px 0; }
          .zastosowania-inner { padding: 0 16px 0 16px; }
          .zastosowania h3 {
            padding: 0;
            font-size: 22px;
            margin-bottom: 16px;
          }
          .use-cases {
            gap: 8px;
            padding: 0 16px 12px 0;
          }
          .use-case {
            flex: 0 0 140px;
            padding: 16px 10px;
            font-size: 12px;
            border-radius: 12px;
          }
          .use-case .icon { font-size: 24px; }
          .use-case:first-child {
            margin-left: 16px;
          }

          /* Dlaczego section */
          .dlaczego { padding: 24px 0; }
          .dlaczego-inner { padding: 0 16px 0 16px; }
          .dlaczego h2 {
            padding-left: 0;
            font-size: 22px;
            margin-bottom: 16px;
          }
          .reason-list {
            padding-left: 0;
            margin-left: 0;
            width: 100%;
            gap: 0;
          }
          .reason-list li {
            padding: 16px 0;
            margin-left: 0;
            padding-left: 0;
            border-left: none;
            border-right: none;
            border-radius: 0;
          }
          .reason-title {
            font-size: 15px;
            margin-bottom: 6px;
            text-align: left;
          }
          .reason-description {
            font-size: 13px;
            line-height: 1.4;
            text-align: left;
          }
          .reason-content {
            padding-left: 0;
            margin-left: 0;
          }

          /* Contact section */
          .contact { padding: 24px 0; }
          .contact-inner { padding: 0 16px; }
          .contact h2 {
            font-size: 22px;
            margin-bottom: 12.8px;
            padding-left: 0;
            text-align: left;
          }
          .contact-info {
            margin-bottom: 16px;
            list-style: none;
            text-align: left;
          }
          .contact-info li {
            font-size: 13px;
            margin-bottom: 7px;
            align-items: center;
            justify-content: flex-start;
          }
          .contact-icon {
            width: 20px;
            height: 20px;
            margin-right: 8px;
          }
          .contact-form {
            width: 100%;
            background: #fff;
            border: 1.5px solid var(--border);
            border-radius: var(--r-lg);
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .form-row { 
            display: grid;
            gap: 12px;
            grid-template-columns: 1fr;
          }
          .contact-form input,
          .contact-form textarea {
            padding: 13px 14px;
            font-size: 15px;
            border-radius: var(--r-md);
            width: 100%;
            border: 1.5px solid var(--border);
            font-family: 'Inter', sans-serif;
            line-height: 1.5;
            color: var(--text);
            outline: none;
            transition: border-color 0.3s ease-in-out, background 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
            background: var(--bg-soft);
            box-sizing: border-box;
          }
          .contact-form input:focus,
          .contact-form textarea:focus {
            border-color: var(--gold);
            background: #fff;
            box-shadow: 0 0 0 3px rgba(210,171,100,0.1);
          }
          .contact-form input::placeholder,
          .contact-form textarea::placeholder {
            color: #888;
          }
          .contact-form textarea {
            min-height: 120px;
            resize: vertical;
          }
          .btn-send {
            padding: 13px 16px;
            font-size: 14px;
            border-radius: var(--r-md);
            width: 100%;
            background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
            color: #fff;
            border: none;
            cursor: pointer;
            font-weight: 600;
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
          }
          .btn-send:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(210,171,100,0.2);
          }
          .btn-send:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          /* Footer */
          .footer-inner {
            padding: 12px 16px;
            font-size: 12px;
          }
        }

        @media (max-width: 900px) {
          .product-card img.basic-product-image {
            width: 80% !important;
            max-width: 80% !important;
          }
        }

        @media (min-width: 901px) {
          .contact h2 {
            font-size: 31px !important;
            font-weight: 700 !important;
            line-height: 1.6 !important;
            letter-spacing: 0.06em !important;
            color: var(--text) !important;
          }

          .reason-title {
            font-size: 19px !important;
            font-weight: 700 !important;
            line-height: 1.4 !important;
            color: var(--dark) !important;
            letter-spacing: normal !important;
            font-family: inherit !important;
          }

          .reason-description {
            font-size: 17px !important;
            font-weight: 400 !important;
            line-height: 1.6 !important;
            color: var(--text-light) !important;
            letter-spacing: normal !important;
            font-family: inherit !important;
          }

          .contact-info li {
            font-size: 18px !important;
            font-weight: 400 !important;
            line-height: 1.6 !important;
          }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <div className="logo">
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SMART%20PROMOTION%20HORIZNOTAL-FTTuCrIrbcszUXUjZ5KMzIX7b0qnJX.png" alt="Smart Promotion Logo" className="logo-image" draggable="false" onContextMenu={handleImageContextMenu} />
          </div>
          <button className="btn-contact" onClick={() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}>Kontakt</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero animate-section">
        <div className="hero-content">
          <div className="hero-label">Zmieniamy zwykły gadżet<br />reklamowy w efektywne<br /><span className="accent-text">narzędzie marketingu cyfrowego.</span></div>
          <div className="hero-description">
            Firmy rozdają artykuły promocyjne.<br />Większość ląduje zapomniana w szufladzie.<br />Nikt ich nie pamięta.
          </div>
          <div className="hero-statement"><span className="accent-text">My nie oferujemy gadżetów.</span><br /><span className="gold-text">Oferujemy klientów.</span></div>
        </div>
      <div className="hero-image hero-image-anim"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Keychain-VCKh1kpEnM8VU3G1wLwLQ2MEfOkJ03.png" alt="iBrelok keychain premium" draggable="false" onContextMenu={handleImageContextMenu} /></div>
      </section>

      {/* POZNAJ */}
      <section className="poznaj-wrapper animate-section">
        <div className="section-poznaj">
          <div>
            <h2>Poznaj iBrelok</h2>
            <p>iBrelok to innowacyjne rozwiązanie łączące gadżet reklamowy z technologią,<br />marketingiem cyfrowym i funkcją praktyczną dla firmy i klienta.</p>
            <ul className="check-list">
              <li>Technologia NFC — natychmiastowe działanie po zbliżeniu do telefonu</li>
              <li>Połączenie funkcji marketingowej z praktycznym codziennym użyciem</li>
              <li>Nowoczesny sposób budowania rozpoznawalności marki</li>
              <li>Skuteczne narzędzie do promocji, sprzedaży i komunikacji</li>
              <li>Szybki dostęp do ofert, katalogów, social mediów i formularzy</li>
              <li>Personalizowany produkt dopasowany do identyfikacji firmy</li>
              <li>Mierzalny ruch, nowe leady i realne wsparcie sprzedaży</li>
              <li>Dowolny kształt, kolor i personalizacja pod markę</li>
              <li>Jeden brelok, dwa światy — komunikacja firmowa i prywatna</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BENEFITS STRIP */}
      <section className="benefits-strip animate-section">
        <div className="benefits-strip-inner">
        <div className="benefit-headline">
          <h2>iBrelok zmienia sposób,<br />w jaki marki nawiązują<br />relacje z klientami.</h2>
          <p>To narzędzie sprzedażowe, marketingowe i brandingowe, które generuje realne wyniki - ruch, leady i sprzedaż.</p>
        </div>
        <div className="benefit-item">
          <div className="benefit-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" stroke="#D2AB64" strokeWidth="2" />
              <path d="M16 24c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8" stroke="#D2AB64" strokeWidth="2" strokeLinecap="round" />
              <path d="M24 20v8M20 24h8" stroke="#D2AB64" strokeWidth="2" strokeLinecap="round" />
              <circle cx="32" cy="16" r="4" fill="#D2AB64" opacity=".3" />
              <path d="M30 14l4 4" stroke="#D2AB64" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h4>Generuje ruch</h4>
          <p>Klient przyciąga iBrelokiem<br />ruch tam, gdzie chcesz.</p>
        </div>
        <div className="benefit-item">
          <div className="benefit-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="28" width="8" height="14" rx="2" fill="#D2AB64" opacity=".4" />
              <rect x="20" y="20" width="8" height="22" rx="2" fill="#D2AB64" opacity=".6" />
              <rect x="32" y="12" width="8" height="30" rx="2" fill="#D2AB64" />
              <path d="M8 26l12-8 8 6 12-14" stroke="#D2AB64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h4>Buduje wizerunek</h4>
          <p>Innowacyjny prezent – nowoczesny wizerunek Twojej firmy.</p>
        </div>
        <div className="benefit-item">
          <div className="benefit-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="16" stroke="#D2AB64" strokeWidth="2" />
              <path d="M24 14v10l6 4" stroke="#D2AB64" strokeWidth="2" strokeLinecap="round" />
              <path d="M36 12l4-4M38 18h4M34 8l-2 4" stroke="#D2AB64" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="36" cy="12" r="3" fill="#D2AB64" opacity=".3" />
            </svg>
          </div>
          <h4>Mierzalne efekty</h4>
          <p>Wiesz, ilu klientów zainteresowało się Twoją ofertą.</p>
        </div>
        </div>
      </section>

      {/* PRODUCT VERSIONS */}
      <div className="section-label animate-section">Produkt</div>

      <div className="product-cards-wrapper animate-section">
      <div className="product-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', height: '100%' }}>
          <div style={{ flex: 1 }}>
            <h3>iBrelok <span>BASIC</span></h3>
            <div className="sub">1 chip NFC</div>
            <ul className="check-list">
              <li>1 aktywny link (ustawiony przez firmę)</li>
              <li>Logo firmy z obu stron</li>
              <li>Dowolny kształt i wielkość</li>
              <li>Zabezpieczenie żywicą z obu stron</li>
              <li>Łańcuszek, ring – metal</li>
              <li>Obwódka plastikowa w różnych kolorach</li>
            </ul>
          </div>
          <div style={{ flexShrink: 0, width: '389px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Keychain-VCKh1kpEnM8VU3G1wLwLQ2MEfOkJ03.png" alt="iBrelok BASIC Product" className="basic-product-image" draggable="false" onContextMenu={handleImageContextMenu} style={{ width: '100%', height: 'auto', maxHeight: '473px', objectFit: 'contain', animation: 'subtleHoverFloat 4s ease-in-out infinite' }} />
          </div>
        </div>
      </div>

      <div className="product-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', height: '100%' }}>
          <div style={{ flex: 1 }}>
            <h3>iBrelok <span>DUAL</span></h3>
            <div className="sub">2 chipy NFC</div>
            <ul className="check-list">
              <li>2 aktywne linki (firma + klient)</li>
              <li>Logo firmy z jednej strony, dowolny obrazek z drugiej</li>
              <li>Możliwość zmiany linku przez klienta</li>
              <li>Dowolny kształt i wielkość</li>
              <li>Zabezpieczenie żywicą z obu stron</li>
              <li>Łańcuszek, ring – metal</li>
              <li>Obwódka plastikowa w różnych kolorach</li>
            </ul>
          </div>
          <div style={{ flexShrink: 0, width: '652px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PRZEKRO%CC%81J-N8M29DBlooehlYaBlLlWuXkgTrKeFp.png" alt="iBrelok DUAL Product" draggable="false" onContextMenu={handleImageContextMenu} style={{ width: '100%', height: 'auto', maxHeight: '792px', objectFit: 'contain', animation: 'subtleHoverFloat 4s ease-in-out infinite' }} />
          </div>
        </div>
      </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="how-it-works animate-section">
        <div className="how-it-works-inner">
        <h2>Jak to działa</h2>
        <div className="steps-grid">
          <div className="step">
            <span className="step-num">1</span>
            <div className="step-icon">
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-JxUbZILMQE2ulo2DueuvQS6aG8mekQ.png" alt="Aktywacja iBreloka" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Aktywujemy Twojego breloka</h4>
            <p>Programujemy iBrelok linkiem do Twojej oferty, strony lub dowolnej treści marketingowej.</p>
          </div>
          <div className="step">
            <span className="step-num">2</span>
            <div className="step-icon">
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-fga6rBC4m5yshkQ2nbWG1OYjx7MqoR.png" alt="Przekazanie breloka klientowi" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Przekazujesz iBrelok klientowi</h4>
            <p>Wręczasz praktyczny gadżet, który od razu buduje pozytywne skojarzenie z Twoją marką.</p>
          </div>
          <div className="step">
            <span className="step-num">3</span>
            <div className="step-icon">
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-HNj64xG2uVsZBnmDBoBPtZh0EZZD6n.png" alt="Zbliżenie breloka do telefonu" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Klient zbliża iBrelok do telefonu</h4>
            <p>Jedno zbliżenie iBreloka do smartfona - szybko, wygodnie i bez aplikacji.</p>
          </div>
          <div className="step">
            <span className="step-num">4</span>
            <div className="step-icon">
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-cOlfJdNOCpLDLTdcre3w75GFvQdpAo.png" alt="Otwarcie treści na telefonie" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Telefon otwiera Twoją treść</h4>
            <p>Klient automatycznie trafia do Twojej oferty, promocji, formularza lub na dowolną wybraną stronę.</p>
          </div>
          <div className="step">
            <span className="step-num">5</span>
            <div className="step-icon">
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-RYjTR1Qgb1jsqlDCvlte9NEqLabA7N.png" alt="Wzrost i rezultaty" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Zyskujesz ruch, leady i sprzedaż</h4>
            <p>Każde użycie iBreloka to mierzalny ruch, nowy lead i wsparcie Twojej sprzedaży oraz wizerunku marki.</p>
          </div>
        </div>
        </div>
      </section>

      {/* SHAPES */}
      <section className="shapes-section animate-section">
        <div className="shapes-section-inner">
        <h2>Dowolne kształty, wielkości i kolory</h2>
        <div className="shapes-grid">
        <div className="shape-item"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1k-6NdcLm9QjypPdZEsM8GJIGU6cplleB.png" alt="Oval keychain" className="keychain-image" draggable="false" onContextMenu={handleImageContextMenu} /></div>
        <div className="shape-item"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2k-CZjHnBW9zMcUIvT2NJtp56u0NjmQte.png" alt="Square keychain" className="keychain-image" draggable="false" onContextMenu={handleImageContextMenu} /></div>
        <div className="shape-item"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3k-eyabWvfZTvttqL25BVHQeC8lPYruhc.png" alt="Oval keychain" className="keychain-image" draggable="false" onContextMenu={handleImageContextMenu} /></div>
        <div className="shape-item"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4k-1WqlOBudherKSS1S2ieIKCn0zGYT77.png" alt="House keychain" className="keychain-image" draggable="false" onContextMenu={handleImageContextMenu} /></div>
        <div className="shape-item"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5k-Hv7TPo5pNtcMBZlivGHOvBQxxe8mzq.png" alt="Rectangular keychain" className="keychain-image" draggable="false" onContextMenu={handleImageContextMenu} /></div>
        <div className="shape-item"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6k-rZqnPeVUHV2mSCJ4AlzGrEDOXoy3Lt.png" alt="Heart keychain" className="keychain-image" draggable="false" onContextMenu={handleImageContextMenu} /></div>
        </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="tools-strip animate-section">
        <div className="tools-strip-inner">
          <div className="tools-headline">
            <h2>iBrelok to narzędzie, które pracuje dla Ciebie</h2>
          </div>
          <div className="tool-item">
            <div className="tool-icon">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/111-Iy3qka5DXyBY01tmQYKD8gKMPQCVWl.png" alt="Narzędzie sprzedażowe" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Narzędzie sprzedażowe</h4>
            <p>Prowadzi klienta bezpośrednio do oferty, promocji, kontaktu, formularza czy katalogu.</p>
          </div>
          <div className="tool-item">
            <div className="tool-icon">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/222-YOAXoK272MfiM1ltDlA9mNwEToncRH.png" alt="Narzędzie marketingowe" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Narzędzie marketingowe</h4>
            <p>Zwiększa zainteresowanie ofertą, generuje ruch, nowe leady i zasięgi.</p>
          </div>
          <div className="tool-item">
            <div className="tool-icon">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/333-RBQqQlvQczemcDnKdUOGAIuHiYy1ub.png" alt="Narzędzie brandingowe" draggable="false" onContextMenu={handleImageContextMenu} />
            </div>
            <h4>Narzędzie brandingowe</h4>
            <p>Klient ma Twoje logo przy sobie – staje się nośnikiem Twojej marki.</p>
          </div>
        </div>
      </section>

      {/* ZASTOSOWANIA */}
      <section className="zastosowania animate-section">
        <div className="zastosowania-inner">
        <h3>Dla kogo</h3>
        <div className="use-cases">
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1i-kJPCXiFe6zfxIcSXZi9x8YJwwWVusP.png" alt="Firmy i korporacje" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />Firmy i<br />korporacje</div>
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2i-Tn3EMnDcppwjwIITgnwLgIVNs2YRVf.png" alt="Miejsca publiczne" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />Miejsca<br />publiczne</div>
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3i-DGqbXAzgkpb22qeLvErjE8xQNm0WQn.png" alt="E-commerce i retail" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />E-commerce<br />i retail</div>
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4i-MJXfHWfYabtQJxlc8T1ywWHgCPoH6A.png" alt="Instytucje kultury i edukacji" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />Instytucje<br />kultury i edukacji</div>
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5i-HM1kd3iw8hUy18Yldt2J7e7NiYHLU6.png" alt="Fundacje i stowarzyszenia" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />Fundacje i<br />stowarzyszenia</div>
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6i-Ox67wUSNlwQHn2vQeixzHoWGfImKbu.png" alt="Eventy, imprezy, wydarzenia" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />Eventy, imprezy,<br />wydarzenia</div>
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7i-Vt1PlL1CBfAZ2MY3Dd8UVQHcdI25jI.png" alt="Targi, wystawy i konferencje" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />Targi, wystawy<br />i konferencje</div>
        <div className="use-case"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8i-n7zh9q6adwZ6Vpi2eDdkRKqOfIZr0B.png" alt="I wiele więcej" className="use-case-icon" draggable="false" onContextMenu={handleImageContextMenu} />I wiele<br />więcej</div>
        </div>
        </div>
      </section>

      {/* DLACZEGO */}
      <section className="dlaczego animate-section">
        <div className="dlaczego-inner">
        <h2>Dlaczego warto</h2>
  <ul className="reason-list">
  <li>
    <div className="reason-content">
      <div className="reason-title">Klient reklamuje markę</div>
      <div className="reason-description">Nosząc iBrelok codziennie przy sobie, klient staje się ambasadorem Twojej marki.</div>
    </div>
  </li>
  <li>
    <div className="reason-content">
      <div className="reason-title">Mierzalna kampania</div>
      <div className="reason-description">Kampania z gadżetami reklamowymi staje się możliwa do analizy.</div>
    </div>
  </li>
  <li>
    <div className="reason-content">
      <div className="reason-title">Realny ruch</div>
      <div className="reason-description">Inwestycja w promocję, która generuje realny ruch na Twojej stronie lub w sklepie.</div>
    </div>
  </li>
  <li>
    <div className="reason-content">
      <div className="reason-title">Każdy iBrelok to lead</div>
      <div className="reason-description">Każdy rozdany iBrelok może stać się nowym leadem i potencjalnym klientem.</div>
    </div>
  </li>
  <li>
    <div className="reason-content">
      <div className="reason-title">Narzędzie sprzedażowe</div>
      <div className="reason-description">To nie koszt marketingowy, to narzędzie zwiększające rozpoznawalność i sprzedaż.</div>
    </div>
  </li>
  </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact animate-section">
        <div className="contact-inner">
          <h2>Skontaktuj się z nami</h2>
          <div>
            <ul className="contact-info">
              <li><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mail_64dp_D2AB64_FILL0_wght400_GRAD0_opsz48-3xubfwne9kxFt0YTQ0CSMiiCAFoJsC.svg" alt="Email" className="contact-icon" draggable="false" onContextMenu={handleImageContextMenu} /> hello@smartpromotion.pl</li>
              <li><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/call_64dp_D2AB64_FILL0_wght400_GRAD0_opsz48-2Q9lbQeSi63Cje7GZZqGuZ67vRf9i3.svg" alt="Phone" className="contact-icon" draggable="false" onContextMenu={handleImageContextMenu} /> +48 690 006 698</li>
              <li><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pin_drop_64dp_D2AB64_FILL0_wght400_GRAD0_opsz48-NKXNt9V97frRG867Upn211zwZRgeMv.svg" alt="Location" className="contact-icon" draggable="false" onContextMenu={handleImageContextMenu} /> Warszawa</li>
            </ul>
          </div>
          <div className="contact-form">
            {showSuccess && <div style={{ color: 'var(--gold)', marginBottom: '16px', fontWeight: '500' }}>Dziękujemy! Twoja wiadomość została wysłana.</div>}
            {error && <div style={{ color: '#e74c3c', marginBottom: '16px', fontWeight: '500' }}>{error}</div>}
            <form onSubmit={handleSubmit} className="contact-form-grid">
              <input 
                type="text" 
                name="name"
                placeholder="Imię i nazwisko" 
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <input 
                type="email" 
                name="email"
                placeholder="Email" 
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <input 
                type="text" 
                name="company"
                placeholder="Firma" 
                value={formData.company}
                onChange={handleInputChange}
              />
              <textarea 
                name="message"
                placeholder="Wiadomość"
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
              <button type="submit" className="btn-send" disabled={isLoading}>
                {isLoading ? 'Wysyłanie...' : 'Wyślij zapytanie'}
              </button>
            </form>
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
