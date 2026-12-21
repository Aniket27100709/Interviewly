import '../style/home.scss';
import React,{useState,useRef} from 'react';
import { useInterview } from '../hooks/useInterview';
import { useNavigate } from 'react-router';

const Home = () => {
    const {loading,generateReport,reports,error}=useInterview();
    const [jobDescription,setJobDescription]=useState("");
    const [selfDescription,setSelfDescription]=useState("");
    const resumeInputRef=useRef();
   const navigate=useNavigate();
    const handleGenerateReport=async()=>{
        const resumeFile=resumeInputRef.current.files[0];
        try {
            const data= await generateReport({jobDescription,selfDescription,resumeFile});
            navigate(`/interview/${data._id}`)
        } catch (requestError) {
            console.error("Failed to generate interview report:", requestError)
        }
    }
    return (
    <main className="home">
      <div className="home-shell">
        <header className="home-header">
          <a className="home-brand" href="/" aria-label="Interviewly home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 5.75A2.75 2.75 0 0 1 7.75 3h8.5A2.75 2.75 0 0 1 19 5.75v7.5A2.75 2.75 0 0 1 16.25 16H11l-4.5 4v-4.2A2.75 2.75 0 0 1 5 13.25v-7.5Z" />
                <path d="M9 8h6M9 11.5h4" />
              </svg>
            </span>
            <span>interviewly</span>
          </a>
          <div className="header-note">
            <span className="status-dot" />
            AI interview workspace
          </div>
          <button className="profile-button" type="button" aria-label="Your profile">
            A
          </button>
        </header>

        <section className="home-intro" aria-labelledby="page-title">
          <p className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT ROLE STARTS HERE</p>
          <h1 id="page-title">
            Walk into your next interview
            <span>with a clear advantage.</span>
          </h1>
          <p className="intro-copy">
            Add the role and a little about yourself. We&apos;ll shape it into a
            focused interview report built around you.
          </p>
        </section>

        <section className="interview-panel" aria-label="Interview report details">
          <div className="panel-heading">
            <div>
              <span className="panel-kicker">GET STARTED</span>
              <h2>Build your interview brief</h2>
            </div>
            <span className="time-estimate">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="7.25" />
                <path d="M10 5.75v4.5l3 1.75" />
              </svg>
              Takes about 2 minutes
            </span>
          </div>

          <div className="interview-fields">
            <section className="field-card job-card" aria-labelledby="job-title">
              <div className="field-heading">
                <span className="step-number">01</span>
                <div>
                  <h3 id="job-title">The role</h3>
                  <p>Start with the job description</p>
                </div>
                <span className="field-tag">Required</span>
              </div>
              <label className="visually-hidden" htmlFor="jobDescription">
                Job description
              </label>
              <textarea
              onChange={(e)=>setJobDescription(e.target.value)}
                name="jobDescription"
                id="jobDescription"
                placeholder="Paste the job description here — responsibilities, requirements, or the full listing..."
                rows="12"
              />
              <p className="field-hint">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="7.25" />
                  <path d="M10 9v4M10 6.5h.01" />
                </svg>
                The more detail you share, the more relevant your report will be.
              </p>
            </section>

            <div className="supporting-fields">
              <section className="field-card resume-card" aria-labelledby="resume-title">
                <div className="field-heading">
                  <span className="step-number">02</span>
                  <div>
                    <h3 id="resume-title">Your resume</h3>
                    <p>Give your experience some context</p>
                  </div>
                  <span className="field-tag optional-tag">Optional</span>
                </div>
                <input
                  ref={resumeInputRef}
                  className="file-input"
                  type="file"
                  name="resume"
                  id="resume"
                  accept=".pdf,application/pdf"
                />
                <label className="upload-area" htmlFor="resume">
                  <span className="upload-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 15V4m0 0L8 8m4-4 4 4M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3" />
                    </svg>
                  </span>
                  <span className="upload-title">Choose a PDF to upload</span>
                  <span className="upload-subtitle">Browse files on your device</span>
                  <span className="upload-format">PDF · MAX 10 MB</span>
                </label>
              </section>

              <section className="field-card about-card" aria-labelledby="about-title">
                <div className="field-heading">
                  <span className="step-number">03</span>
                  <div>
                    <h3 id="about-title">A little about you</h3>
                    <p>What should we know about your goals?</p>
                  </div>
                  <span className="field-tag optional-tag">Optional</span>
                </div>
                <label className="visually-hidden" htmlFor="selfDescription">
                  Tell us about yourself
                </label>
                <textarea
                onChange={(e)=>setSelfDescription(e.target.value)}
                  name="selfDescription"
                  id="selfDescription"
                  placeholder="Share your strengths, experience, or what you'd like to work on..."
                  rows="4"
                />
              </section>
            </div>
          </div>

            {reports.length>0 && (
                <section className='recent-reports'>
                    <h2>My Recent Interview Plan</h2>
                    <ul className='reports-list'>
                        {reports.map(report=>(
                            <li key={report._id} className='report-item' onClick={()=>navigate(`/interview/${report._id}`)}>
                                <h3>{report.title || 'Untitled Position'}</h3>
                                <p className='report-meta'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                <p className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>Match Score: {report.matchScore}%</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

          <footer className="panel-footer">
            <p className="privacy-note">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="4.25" y="8.5" width="11.5" height="8" rx="1.75" />
                <path d="M6.75 8.5V6.25a3.25 3.25 0 0 1 6.5 0V8.5M10 11.5v2" />
              </svg>
              Your information stays private and secure.
            </p>
            <button onClick={handleGenerateReport} className="button button-primary generate-button" type="button" disabled={loading}>
              {loading ? "Generating report..." : "Generate interview report"}
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" />
              </svg>
            </button>
          </footer>
          {error && <p className="request-error" role="alert">{error}</p>}
        </section>

        <p className="home-footnote">
          A thoughtful preparation makes all the difference. You&apos;ve got this.
        </p>
      </div>
    </main>
  );
};

export default Home;
