import React, { useEffect, useState } from 'react';
import { useRoute } from '../../router';
import { getTrackById, defaultTrackId } from '../../data/tracks';
import { getExperiencesForTrack, education } from '../../data/resume';
import { certifications, isroParticipation } from '../../data/certifications';
import { patentInfo } from '../../data/patents';
import { CertTimeline } from './CertTimeline';
import { BranchedMenu } from '../../components/BranchedMenu/BranchedMenu';
import { ExperienceCard } from '../../components/ExperienceCard/ExperienceCard';
import { HorizonBloom } from '../../components/HorizonBloom/HorizonBloom';
import { TechText } from '../../components/TechText/TechText';
import './Resume.css';

export function ResumePage({ track: initialTrack }) {
  const { navigate } = useRoute();
  const [copiedPatentNo, setCopiedPatentNo] = useState(false);
  const currentTrackId = initialTrack || defaultTrackId;
  const currentTrack = getTrackById(currentTrackId);
  const trackExperiences = getExperiencesForTrack(currentTrackId);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      if (hash.startsWith('#cert-') || hash.startsWith('#isro-')) {
        const certId = hash.replace('#cert-', '').replace('#', '');
        const targetCert = certifications.find((c) => c.id === certId);
        if (targetCert && !targetCert.tracks.includes(currentTrackId)) {
          navigate(`/resume/${targetCert.tracks[0]}${hash}`, { replace: true });
          return;
        }
        setTimeout(() => {
          const el = document.getElementById(`cert-${certId}`) || document.getElementById(certId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 250);
      } else if (hash === '#patent') {
        if (!patentInfo.tracks.includes(currentTrackId)) {
          navigate(`/resume/${patentInfo.tracks[0]}#patent`, { replace: true });
          return;
        }
        setTimeout(() => {
          const el = document.getElementById('patent');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 250);
      }
    }
  }, [currentTrackId, navigate]);

  const handleTrackChange = (newTrackId) => {
    navigate(`/resume/${newTrackId}`);
  };

  return (
    <div className="resume-page-wrapper">
      {/* Top Header with Calmer Horizon Bloom */}
      <section className="resume-hero">
        <HorizonBloom
          compact={true}
          interactive={false}
          intro={false}
          sunrise={0.7}
          flare={0.4}
          stars={0.3}
          atmosphere={0.6}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <span className="section-label">SPECIALIZATION // RESUME</span>
          <h1 className="sr-only">Resume</h1>
          <div className="page-title-tech" aria-hidden="true">
            <TechText
              text="Resume"
              fontFamily="Outfit, sans-serif"
              fontWeight={800}
              fontSize={96}
              letterSpacing={-0.04}
              color="#f5efe8"
              accentColor="#ff7a1a"
              reveal="letter"
              specks={8}
              labels={false}
              sweep={false}
            />
          </div>
          <p className="resume-subtitle">
            Pick a track to see the resume that fits what you're looking for.
          </p>

          {/* Branched Menu Track Switcher */}
          <BranchedMenu
            activeTrackId={currentTrackId}
            onSelectTrack={handleTrackChange}
          />
        </div>
      </section>

      {/* Main Track Details */}
      <div className="container">
        {/* Track Header (Compact) */}
        <header className="track-head">
          <div className="track-head__main">
            <p className="track-head__label">{currentTrack.label}</p>
            <h2>{currentTrack.headline}</h2>
            <p className="track-head__summary">{currentTrack.summary}</p>
            <p className="track-head__skills">{currentTrack.skills.join(" / ")}</p>
          </div>
          <ul className="track-head__facts">
            {currentTrack.facts.map((f) => (
              <li key={f.label}><b>{f.value}</b> {f.label}</li>
            ))}
          </ul>
        </header>

        {/* Experience Section */}
        {trackExperiences.length > 0 && (
          <section className="resume-section">
            <h2 className="resume-sec-title">Experience & Leadership</h2>
            {trackExperiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </section>
        )}

        {/* Education Section */}
        <section className="resume-section">
          <h2 className="resume-sec-title">Education</h2>
          {education.map((edu, idx) => (
            <div key={idx} className="education-card">
              <div className="education-header">
                <h3 className="education-degree">{edu.degree}</h3>
                <span className="education-period">{edu.period}</span>
              </div>
              <div className="education-institution">{edu.institution}</div>
              {edu.honors && <div className="education-honors">{edu.honors}</div>}
              <p className="education-details">{edu.details}</p>
            </div>
          ))}
        </section>

        {/* Patent & Technology Transfer (AI/ML & Developer Tracks) */}
        {patentInfo.tracks.includes(currentTrackId) && (
          <section id="patent" className="resume-section">
            <h2 className="resume-sec-title">Patent &amp; Technology Transfer</h2>
            <article className="patent-showcase-card">
              <div className="patent-header">
                <div className="isro-meta">
                  <span className="isro-issuer">{patentInfo.office}</span>
                  <span className="isro-chip-type">{patentInfo.patentType}</span>
                  <span className="cert-verified">{patentInfo.status}</span>
                </div>
                <h3 className="patent-title">{patentInfo.title}</h3>
                <p className="patent-commercial">
                  Commercialized as <strong>{patentInfo.commercialTitle}</strong> · {patentInfo.commercialization.milestone}
                </p>
                <p className="isro-desc">{patentInfo.summary}</p>
              </div>

              <dl className="patent-meta-grid">
                <div>
                  <dt>Application No.</dt>
                  <dd><code>{patentInfo.applicationNo}</code></dd>
                </div>
                <div>
                  <dt>Publication No.</dt>
                  <dd><code>{patentInfo.publicationNo}</code> (Journal {patentInfo.journalNo})</dd>
                </div>
                <div>
                  <dt>Filing Date</dt>
                  <dd>{patentInfo.filingDate}</dd>
                </div>
                <div>
                  <dt>Publication Date</dt>
                  <dd>{patentInfo.publicationDate}</dd>
                </div>
                <div>
                  <dt>Applicant</dt>
                  <dd>{patentInfo.applicant}</dd>
                </div>
                <div>
                  <dt>Inventors</dt>
                  <dd>
                    {patentInfo.inventors.map((inv, idx) => (
                      <span key={inv}>
                        {inv === 'Krishan Gupta' ? <strong>{inv}</strong> : inv}
                        {idx < patentInfo.inventors.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>Industry Partner</dt>
                  <dd>{patentInfo.commercialization.partner} ({patentInfo.commercialization.date})</dd>
                </div>
                <div>
                  <dt>IPC Classification</dt>
                  <dd className="patent-ipc">{patentInfo.ipcCodes.join(' · ')}</dd>
                </div>
              </dl>

              <ul className="patent-highlights">
                {patentInfo.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="isro-actions">
                <a
                  className="cert-btn cert-btn--primary"
                  href={patentInfo.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify on IP India Search &#8599;
                </a>
                <button
                  type="button"
                  className="cert-btn"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(patentInfo.applicationNo);
                      setCopiedPatentNo(true);
                      setTimeout(() => setCopiedPatentNo(false), 1500);
                    } catch {
                      /* ignore */
                    }
                  }}
                >
                  {copiedPatentNo ? 'Copied Application No.' : `Copy App No. (${patentInfo.applicationNo})`}
                </button>
              </div>

              <div className="patent-gallery">
                {patentInfo.media.map((m) => (
                  <a
                    key={m.id}
                    href={m.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="patent-media-card"
                    title={`Open ${m.caption}`}
                  >
                    <div className="patent-media-thumb">
                      <img src={m.src} alt={m.alt} loading="lazy" />
                    </div>
                    <span className="patent-media-caption">{m.caption} &#8599;</span>
                  </a>
                ))}
              </div>
            </article>
          </section>
        )}

        {/* Hackathons */}
        <section id="hackathons-competitions" className="resume-section">
          <h2 className="resume-sec-title">Hackathons</h2>
          <div id="cert-isro-hackathon-2026" className="isro-showcase-card">
            <div className="isro-card-inner">
              <div className="isro-media">
                <a
                  href={isroParticipation.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="isro-img-btn"
                  title="View ISRO Certificate"
                >
                  <img src={isroParticipation.image} alt={isroParticipation.title} loading="lazy" />
                </a>
              </div>
              <div className="isro-body">
                <div className="isro-meta">
                  <span className="isro-issuer">{isroParticipation.issuer}</span>
                  <span className="isro-chip-type">{isroParticipation.type}</span>
                  <span className="cert-verified">Verified</span>
                </div>
                <h3 className="isro-title">{isroParticipation.title}</h3>
                <p className="isro-date">{isroParticipation.date}</p>
                <p className="isro-desc">{isroParticipation.description}</p>
                <ul className="cert-skills">
                  {isroParticipation.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="isro-actions">
                  {isroParticipation.credentialUrl && isroParticipation.credentialUrl.startsWith('http') && (
                    <a
                      className="cert-btn cert-btn--primary"
                      href={isroParticipation.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify Participation &#8599;
                    </a>
                  )}
                  {((isroParticipation.certificateUrl && isroParticipation.certificateUrl.startsWith('http')) || isroParticipation.image) && (
                    <a
                      className="cert-btn"
                      href={isroParticipation.certificateUrl || isroParticipation.image}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="resume-section">
          <h2 className="resume-sec-title">Certifications & Validations</h2>
          <CertTimeline certs={certifications} track={currentTrackId} />
        </section>
      </div>
    </div>
  );
}
