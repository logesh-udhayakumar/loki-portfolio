import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { Award, Eye, Download, Maximize2, X, ExternalLink, Copy, Check, ShieldCheck } from 'lucide-react';

// You can add more certificates to this array in the future
const certificatesData = [
  {
    id: 1,
    title: 'LAHTP',
    issuer: 'Selfmade Ninja Academy',
    date: 'Sep 2023',
    driveId: '1NkRxXnaRyJXuTXHJuCX5f7AUb8pUMYCu',
    certId: 'cd224639d3',
    verifyLink: 'https://selfmade.ninja/verify-cert'
  }
];

const Certificates = () => {
  const [activePreview, setActivePreview] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const togglePreview = (id) => {
    if (activePreview === id) {
      setActivePreview(null);
    } else {
      setActivePreview(id);
    }
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <PageWrapper>
      <div className="page-center" style={{ alignItems: 'center' }}>
        <h1 className="section-title" style={{ marginBottom: '10px' }}>
          My <span className="text-gradient-primary">Certificates</span>
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '40px', textAlign: 'center' }}>
          A showcase of my continuous learning and professional achievements.
        </p>

        <div className="certificates-grid">
          {certificatesData.map((cert, index) => {
            const viewLink = `https://drive.google.com/file/d/${cert.driveId}/view?usp=sharing`;
            const previewLink = `https://drive.google.com/file/d/${cert.driveId}/preview`;
            const downloadLink = `https://drive.google.com/uc?export=download&id=${cert.driveId}`;

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="certificate-card glass"
              >
                {/* Header Section */}
                <div className="cert-header">
                  <div className="cert-icon-wrapper">
                    <Award size={32} color="var(--color-secondary)" />
                  </div>
                  <div className="cert-info">
                    <h2>{cert.title}</h2>
                    <p>{cert.issuer} &bull; {cert.date}</p>
                  </div>
                </div>

                {/* ID & Verification */}
                {(cert.certId || cert.verifyLink) && (
                  <div className="cert-meta-container">
                    {cert.certId && (
                      <div className="cert-id-badge">
                        <span className="cert-id-label">ID:</span>
                        <span className="cert-id-value">{cert.certId}</span>
                        <button 
                          className="copy-btn" 
                          onClick={() => handleCopy(cert.id, cert.certId)}
                          title="Copy ID"
                          aria-label="Copy certificate ID"
                        >
                          {copiedId === cert.id ? <Check size={14} color="#4ade80" /> : <Copy size={14} />}
                        </button>
                      </div>
                    )}
                    {cert.verifyLink && (
                      <a 
                        href={cert.verifyLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="verify-link"
                      >
                        <ShieldCheck size={14} /> Verify
                      </a>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="cert-actions">
                  <motion.button
                    onClick={() => togglePreview(cert.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`action-btn ${activePreview === cert.id ? 'active' : ''}`}
                    style={{ flex: 1 }}
                  >
                    {activePreview === cert.id ? <X size={16} /> : <Eye size={16} />}
                    {activePreview === cert.id ? 'Close' : 'Preview'}
                  </motion.button>

                  <motion.a
                    href={downloadLink}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="action-btn primary"
                    title="Download PDF"
                    aria-label="Download certificate"
                  >
                    <Download size={18} />
                  </motion.a>

                  <motion.a
                    href={viewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="action-btn secondary"
                    title="Open in Drive"
                    aria-label="Open certificate in Drive"
                  >
                    <ExternalLink size={18} />
                  </motion.a>
                </div>

                {/* Preview Section */}
                <AnimatePresence>
                  {activePreview === cert.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: '400px' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="cert-preview-wrapper"
                    >
                      <iframe
                        src={previewLink}
                        width="100%"
                        height="100%"
                        allow="autoplay"
                        style={{ border: 'none', borderRadius: '12px' }}
                        title={`${cert.title} Preview`}
                      ></iframe>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .certificates-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 350px), 1fr));
          gap: 30px;
          width: 100%;
          max-width: 1000px;
        }

        .certificate-card {
          width: 100%;
          padding: 30px;
          border-radius: 20px;
          border: 1px solid var(--color-border);
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(20px);
          display: flex;
          flex-direction: column;
          gap: 22px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .certificate-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          border-color: rgba(121, 40, 202, 0.3);
        }

        .cert-header {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .cert-icon-wrapper {
          width: 60px;
          height: 60px;
          background: rgba(121, 40, 202, 0.1);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(121, 40, 202, 0.2);
          flex-shrink: 0;
        }

        .cert-info h2 {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .cert-info p {
          color: var(--color-primary-text);
          font-weight: 500;
          font-size: 0.85rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .cert-meta-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(0, 0, 0, 0.2);
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .cert-id-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: monospace;
          font-size: 0.9rem;
        }

        .cert-id-label {
          color: var(--color-text-secondary);
        }

        .cert-id-value {
          color: var(--color-text-primary);
          font-weight: 600;
          letter-spacing: 1px;
        }

        .copy-btn {
          background: transparent;
          border: none;
          color: var(--color-text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          border-radius: 6px;
          transition: all 0.2s;
        }

        .copy-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--color-primary-text);
        }

        .verify-link {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--color-primary-text);
          font-size: 0.85rem;
          font-weight: 600;
          text-decoration: none;
          padding: 6px 12px;
          background: rgba(121, 40, 202, 0.1);
          border-radius: 8px;
          transition: all 0.2s;
        }

        .verify-link:hover {
          background: rgba(121, 40, 202, 0.2);
          transform: translateY(-1px);
        }

        .cert-actions {
          display: flex;
          gap: 12px;
        }

        .action-btn {
          padding: 12px 16px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid var(--color-border);
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
          text-decoration: none;
        }

        .action-btn.primary {
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          border: none;
          box-shadow: 0 4px 15px rgba(121, 40, 202, 0.2);
          padding: 12px 18px;
        }

        .action-btn.secondary {
          padding: 12px 18px;
        }

        .action-btn.active {
          background: var(--color-surface-hover);
          border-color: var(--color-primary);
        }

        .cert-preview-wrapper {
          width: 100%;
          background: #000;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--color-border);
          margin-top: 5px;
        }

        @media (max-width: 600px) {
          .certificates-grid {
            grid-template-columns: 1fr;
          }
          .cert-actions {
            flex-wrap: wrap;
          }
          .cert-actions .action-btn:first-child {
            width: 100%;
            flex: none;
          }
          .cert-meta-container {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
          .verify-link {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </PageWrapper>
  );
};

export default Certificates;
