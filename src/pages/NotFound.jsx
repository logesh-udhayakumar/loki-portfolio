import React from 'react';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const NotFound = () => (
  <PageWrapper>
    <div className="page-center" style={{ alignItems: 'center', textAlign: 'center' }}>
      <h1 className="section-title" style={{ marginBottom: '1rem' }}>Page not found</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
        This link doesn't go anywhere.
      </p>
      <Link to="/" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>Go to the home page</Link>
    </div>
  </PageWrapper>
);

export default NotFound;
