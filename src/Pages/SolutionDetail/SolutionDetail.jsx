import React, { Suspense, lazy } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import './SolutionDetail.css';
import spotlightSolutions from '../../data/spotlightSolutions';

const Footer = lazy(() => import('../../Components/Footer/Footer'));

function SolutionDetail() {
  const { solutionSlug } = useParams();
  const solution = spotlightSolutions.find((item) => item.slug === solutionSlug);

  if (!solution) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="solution-detail-page">
      <section
        className="solution-detail-hero"
        style={{ backgroundImage: `url("${solution.image}")` }}
      >
        <div className="solution-detail-overlay"></div>

        <div className="solution-detail-content">
          <nav className="solution-detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>{' > '}</span>
            <span>Our Cool Solutions</span>
            <span>{' > '}</span>
            <span>{solution.title}</span>
          </nav>

          <p className="solution-detail-label">{solution.sectionLabel}</p>
          <h1>{solution.title}</h1>
          <p className="solution-detail-description">{solution.detailDescription}</p>

          <div className="solution-detail-actions">
            <Link to={solution.readMoreLink} className="solution-detail-read-more">
              Read more
            </Link>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="section-loading">
            <div className="loading-pulse"></div>
            <p>Loading footer...</p>
          </div>
        }
      >
        <Footer />
      </Suspense>

      <Link to="/contact" className="sticky-get-in-touch-btn">
        Get in Touch
      </Link>
    </div>
  );
}

export default SolutionDetail;
