import React from 'react'
import '../css/Work.css'

const Work = () => {
  return (
    <section id="work" className="work-section">
      <h2>Work Experience</h2>

      <div className="work-container">
        {/* Content Role */}
        <div className="job job-tech">
          <h3>Sitecore Content Author</h3>
          <p className="job-duration">2022 – Present</p>
          <p className="job-company">Accenture | Mumbai, India</p>

          <ul className="split-list">
            <li>Managed end-to-end web content publishing using Sitecore, ensuring accuracy, consistency, and timely delivery.</li>
            <li>Created, edited, and maintained web pages using structured templates, components, and layouts within the CMS.</li>
            <li>Handled website structure including page hierarchy, navigation flow, and content organization for better usability.</li>
            <li>Performed content publishing workflows including approvals, scheduling, and version control.</li>

            <li>Ensured high publishing quality through validation checks, link testing, and pre-live content reviews.</li>
            <li>Maintained SEO best practices including metadata management, keyword optimization, and URL structuring.</li>
            <li>Ensured accessibility compliance (WCAG) and optimized content for performance and responsiveness.</li>

            <li>Conducted regular content audits to maintain accuracy, relevance, and consistency across web pages.</li>
            <li>Supported large-scale content migrations, bulk updates, and multi-site content management.</li>

            <li>Collaborated with cross-functional teams (design, development, QA) for smooth publishing and deployment.</li>
            <li>Identified and resolved publishing issues, broken links, and content inconsistencies.</li>
          </ul>
        </div>

        {/* Healthcare Role */}
        <div className="job job-health">
          <h3>Health Operations Associate</h3>
          <p className="job-duration">2018 – 2022</p>
          <p className="job-company">Accenture | Mumbai, India</p>

      <ul>
    <li>Processed healthcare insurance claims involving manual calculations based on policy terms and coverage details.</li>
    <li>Reviewed and interpreted insurance policies to ensure accurate claim adjudication and compliance.</li>
    <li>Handled HMO (Health Maintenance Organization) processes, ensuring correct application of benefits and guidelines.</li>
    <li>Performed detailed data validation and quality checks to maintain high accuracy and reduce processing errors.</li>
    <li>Collaborated with internal teams to resolve discrepancies and improve workflow efficiency.</li>
    <li>Maintained strict adherence to compliance standards, turnaround time, and service-level agreements (SLAs).</li>
  </ul>
        </div>
      </div>
    </section>
  )
}

export default Work