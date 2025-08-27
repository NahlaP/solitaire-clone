'use client';

import Head from 'next/head';
import { useEffect } from 'react';
import "./user-docx.scss";
import BackArrow from "../../components/BackArrow"

export default function UserDocxPage() {

  useEffect(() => {
    
    const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('#toc a'));
    const onTocClick = (e: Event) => {
      e.preventDefault();
      const a = e.currentTarget as HTMLAnchorElement;
      const targetId = a.getAttribute('href')!;
      const el = document.querySelector(targetId);
      if (el) {
        window.scrollTo({ top: (el as HTMLElement).offsetTop - 20, behavior: 'smooth' });
        history.pushState(null, '', targetId);
      }
    };
    tocLinks.forEach((a) => a.addEventListener('click', onTocClick));

    // Scroll-to-top button visibility
    const scrollTopBtn = document.getElementById('scrollTop')!;
    const onScroll = () => {
      if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', onScroll);

    // Scroll to top click
    const onTopClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    scrollTopBtn.addEventListener('click', onTopClick);

    // Toggle submenu (+ / -)
    const toggleButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.toggle-submenu'));
    const onToggle = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      const btn = e.currentTarget as HTMLButtonElement;
      const listItem = btn.closest('.has-submenu') as HTMLElement;
      const submenu = listItem?.querySelector('.submenu') as HTMLElement;
      const isExpanded = listItem?.classList.contains('active');

      // Close others
      if (!isExpanded) {
        Array.from(document.querySelectorAll<HTMLElement>('.has-submenu.active')).forEach((item) => {
          item.classList.remove('active');
          const sm = item.querySelector('.submenu') as HTMLElement;
          const t = item.querySelector('.toggle-submenu') as HTMLElement;
          if (sm) sm.style.maxHeight = '0';
          if (t) t.textContent = '+';
        });
      }

      listItem?.classList.toggle('active');
      if (submenu) submenu.style.maxHeight = listItem?.classList.contains('active') ? '1000px' : '0';
      btn.textContent = listItem?.classList.contains('active') ? '-' : '+';
    };
    toggleButtons.forEach((b) => b.addEventListener('click', onToggle));

    // Auto-expand current hash section
    const currentHash = window.location.hash;
    if (currentHash) {
      const currentLink = document.querySelector(`.toc a[href="${currentHash}"]`);
      if (currentLink) {
        let parent = currentLink.closest('.has-submenu') as HTMLElement | null;
        while (parent) {
          parent.classList.add('active');
          const sm = parent.querySelector('.submenu') as HTMLElement;
          const t = parent.querySelector('.toggle-submenu') as HTMLElement;
          if (sm) sm.style.maxHeight = '1000px';
          if (t) t.textContent = '-';
          parent = parent.parentElement?.closest('.has-submenu') as HTMLElement | null;
        }
      }
    }

    // FAQ dropdowns
    const faqQs = Array.from(document.querySelectorAll<HTMLElement>('.faq-question'));
    const onFaqClick = (e: Event) => {
      const q = e.currentTarget as HTMLElement;
      const item = q.parentElement as HTMLElement;
      const active = item.classList.contains('active');
      // close others
      if (!active) {
        Array.from(document.querySelectorAll<HTMLElement>('.faq-item.active')).forEach((it) =>
          it.classList.remove('active')
        );
      }
      item.classList.toggle('active');
    };
    faqQs.forEach((q) => q.addEventListener('click', onFaqClick));

    return () => {
      tocLinks.forEach((a) => a.removeEventListener('click', onTocClick));
      window.removeEventListener('scroll', onScroll);
      scrollTopBtn.removeEventListener('click', onTopClick);
      toggleButtons.forEach((b) => b.removeEventListener('click', onToggle));
      faqQs.forEach((q) => q.removeEventListener('click', onFaqClick));
    };
  }, []);

  return (
    <>
      <Head>
       
        <title>RDD MS – User Manual</title>

      </Head>

      <header>
         <div className="back-row">
                <BackArrow to="/dashboard"/>
              </div>
        <h1>RDD MS – User Manual</h1>
        <p>
          <strong>Version 2.0</strong> | Prepared by: PDD
        </p>
      </header>

      <div className="container">
        <div className="outer_toc">
          <nav className="toc" id="toc">
            <h3>Table of Contents</h3>
            <ul>
              <li>
                <a href="#introduction">1. Introduction</a>
              </li>

              <li className="has-submenu">
                <div className="toc-item-wrapper">
                  <a href="#getting-started">2. Getting Started</a>
                  <button className="toggle-submenu" aria-expanded={false}>
                    +
                  </button>
                </div>
                <ul className="submenu">
                  <li>
                    <a href="#user-roles">- User Roles</a>
                  </li>
                </ul>
              </li>

              <li className="has-submenu">
                <div className="toc-item-wrapper">
                  <a href="#initial-setup">3. Initial Setup Process</a>
                  <button className="toggle-submenu" aria-expanded={true}>
                    +
                  </button>
                </div>
                <ul className="submenu">
                  <li>
                    <a href="#step1">- Step 1: SMT Login</a>
                  </li>
                  <li>
                    <a href="#step2">- Step 2: Create New Client</a>
                  </li>
                  <li>
                    <a href="#step3">- Step 3: CAR Development Setup</a>
                  </li>
                  <li>
                    <a href="#step4">- Step 4: SMT Ticket Notification</a>
                  </li>
                  <li>
                    <a href="#step5">- Step 5: Create RDD Lead Profile</a>
                  </li>
                  <li>
                    <a href="#step6">- Step 6: RDD Lead Team Setup</a>
                  </li>
                  <li>
                    <a href="#step7">- Step 7: SMT Creates Team Members</a>
                  </li>
                  <li>
                    <a href="#step8">- Step 8: Unit Assignment</a>
                  </li>
                </ul>
              </li>

              <li className="has-submenu">
                <div className="toc-item-wrapper">
                  <a href="#dashboard">4. Dashboard Overview</a>
                  <button className="toggle-submenu" aria-expanded={false}>
                    +
                  </button>
                </div>
                <ul className="submenu">
                  <li>
                    <a href="#unit-list">- Unit List</a>
                  </li>
                  <li>
                    <a href="#floor-plan">- Interactive Floor Plan</a>
                  </li>
                </ul>
              </li>

              <li className="has-submenu">
                <div className="toc-item-wrapper">
                  <a href="#unit-specific">5. Unit Specific Page</a>
                  <button className="toggle-submenu" aria-expanded={false}>
                    +
                  </button>
                </div>
                <ul className="submenu">
                  <li>
                    <a href="#unit-info">- Unit Info &amp; Tasks</a>
                  </li>
                  <li>
                    <a href="#milestones">- Milestones Widget</a>
                  </li>
                  <li>
                    <a href="#process-chart">- Process Chart Widget</a>
                  </li>
                  <li>
                    <a href="#chronology-report">- Chronology Report</a>
                  </li>
                </ul>
              </li>

              <li>
                <a href="#unit-form">6. Unit Specific Form Page</a>
              </li>

              <li>
                <a href="#master-tracker">7. Master Tracker</a>
              </li>

              <li className="has-submenu">
                <div className="toc-item-wrapper">
                  <a href="#tools-support">8. Tools &amp; Support</a>
                  <button className="toggle-submenu" aria-expanded={false}>
                    +
                  </button>
                </div>
                <ul className="submenu">
                  <li>
                    <a href="#notes">- Notes Tool</a>
                  </li>
                  <li>
                    <a href="#notifications">- Smart Notifications</a>
                  </li>
                  <li>
                    <a href="#tickets">- Ticketing System</a>
                  </li>
                </ul>
              </li>

              <li>
                <a href="#faqs">9. FAQs</a>
              </li>
            </ul>
          </nav>
        </div>

        <main className="content" id="content">
          <section id="introduction">
            <h2 style={{ marginTop: 0 }}>1. Introduction</h2>
            <p>
              Welcome to RDD Online, your centralized platform for managing tenant communication,
              design forms, and delivery processes. This manual will guide you through each feature,
              ensuring you make the most out of every tool provided.
            </p>
          </section>

          <section id="getting-started">
            <h2>2. Getting Started</h2>
            <p>This section is intended for all users logging into RDD Online for the first time.</p>

            <div className="feature-card">
              <h2>Logging In</h2>
              <p>
                To access RDD Online, users must log in using the credentials provided by the SMT
                (Admin). Each user will be assigned a specific role within the system that controls
                what sections they can access.
              </p>

              <div className="login-form">
                <h2>Login Steps:</h2>
                <ol>
                  <li>
                    Go to:{' '}
                    <a href="https://solitaire-dev.pd-design.me" target="_blank">
                      https://solitaire-dev.pd-design.me
                    </a>
                  </li>
                  <li>Enter your email and password</li>
                  <li>
                    Click <strong>Login</strong>
                  </li>
                </ol>
                <p>
                  If this is your first time logging in, you may be prompted to update your
                  password.
                </p>
              </div>
            </div>

            <div id="user-roles">
              <h3>User Roles in the System</h3>
              <p>
                RDD Online is designed for multiple user types, each with specific responsibilities.
                Here are the main roles:
              </p>

              <table>
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>SMT Admin</td>
                    <td>System Management Team – manages user setup and unit creation</td>
                  </tr>
                  <tr>
                    <td>CAR</td>
                    <td>Client Appointed Representative – submits initial setup information</td>
                  </tr>
                  <tr>
                    <td>RDD Lead</td>
                    <td>Manages the RDD team and unit assignments</td>
                  </tr>
                  <tr>
                    <td>Delivery Manager / Designer</td>
                    <td>Handles delivery stages and form submissions</td>
                  </tr>
                </tbody>
              </table>

              <p>
                <em>
                  Your experience with RDD Online will be tailored to the role assigned to you.
                </em>
              </p>

              <div className="note-box">
                <h4>What's Next?</h4>
                <p>
                  Once the user logs in successfully, their dashboard becomes the control center for
                  actions. However, before a full team can operate in the system, the Initial Setup
                  Process must be completed by the SMT.
                </p>
                <p>
                  Please proceed to the next section: <strong>“Initial Setup Process (Admin – SMT
                  Users)”</strong> – for a detailed step-by-step onboarding procedure.
                </p>
              </div>
            </div>
          </section>

          <section id="initial-setup">
            <h2>3. Initial Setup Process (Admin – SMT Users)</h2>
            <p>
              This section outlines the step-by-step procedure for SMT Admins to onboard a new
              client into RDD Online.
            </p>

            <img alt="" className="image_screen" src="/user-docx/img/login.png" />

            <div id="step1" className="feature-card">
              <h3>➤ Step 1: SMT Logs into RDD Online</h3>
              <div className="login-form">
                <h2>Steps to Login:</h2>
                <ol>
                  <li>
                    Visit:{' '}
                    <a href="https://solitaire-dev.pd-design.me" target="_blank">
                      https://solitaire-dev.pd-design.me
                    </a>
                  </li>
                  <li>Use your pre-created SMT Admin credentials</li>
                  <li>Click Login</li>
                </ol>
                <p>
                  <strong>Note:</strong> A new database should already include the Admin/SMT profile
                  to allow immediate login.
                </p>
                <p>
                  If you forgot your password, kindly temporary notify the support via email. The
                  "Forgot password" is disabled for security purposes and the live support feature
                  is currently under development.
                </p>
              </div>
            </div>

            <div id="step2" className="feature-card">
              <h3>➤ Step 2: Create New Client (Silo)</h3>
              <h4>Steps:</h4>
              <ol>
                <li>Navigate to <strong>User Maintenance</strong> from the sidebar</li>
                <li>Click "+ Add" to new user</li>
                <li>Fill in client/company details (name, contact, email, etc.)</li>
                <li>Assign the user role as "CAR"</li>
                <li>
                  Click &nbsp; <strong>Save</strong>
                </li>
              </ol>
              <p>
                This creates the initial silo/database for the new client. CAR will now receive
                login credentials and the RDD Online access link through email notifying that the
                client has been appointed and the profile has been created, attaching its user
                credentials for log-in.
              </p>
            </div>
            <img alt="" className="image_screen" src="/user-docx/img/user-admin.png" />
            <img alt="" className="image_screen" src="/user-docx/img/userCreate-admin.png" />

            <div id="step3" className="feature-card">
              <h3>➤ Step 3: CAR Logs In and Fills Up Development Setup</h3>
              <h4>Steps:</h4>
              <ol>
                <li>CAR to access RDD online and logs in</li>
                <li>Navigate to Client Setup page → Development Setup form</li>
                <li>CAR fills up the client "Development Setup"</li>
                <li>CAR assigns the RDD lead</li>
                <li>CAR to upload Unit list</li>
                <li>Click Submit</li>
              </ol>
              <img alt="" className="image_screen" src="/user-docx/img/client-setup.png" />
            </div>

            <div id="step4" className="feature-card">
              <h3>➤ Step 4: SMT Receives Ticket Notification</h3>
              <h4>Steps:</h4>
              <ol>
                <li>SMT is notified of a new submission via ticketing</li>
                <li>Open the ticket to view the development setup request from the CAR</li>
              </ol>
              <p>
                The ticket will include all submitted information including the RDD lead profile
                details and uploaded unit list.
              </p>
              <img
                alt=""
                className="image_screen"
                src="/user-docx/img/Development-setup-ticket.png"
              />
            </div>

            <div id="step5" className="feature-card">
              <h3>➤ Step 5: Create RDD Lead Profile and Pre-Configure Units</h3>
              <h4>Steps:</h4>
              <ol>
                <li>
                  SMT to access User Maintenance to create a new user profile for the RDD Lead
                </li>
                <li>Assign the role as RDD Lead</li>
                <img alt="" className="image_screen" src="/user-docx/img/add-user.png" />
                <li>Go to Unit Maintenance</li>
                <li>Encode all units (as provided by CAR)</li>
                <li>Pre-assign unit details and placeholders</li>
                <img alt="" className="image_screen" src="/user-docx/img/unitlist-upload.png" />
                <img alt="" className="image_screen" src="/user-docx/img/unitlist-excel.png" />
              </ol>
              <p>The RDD Lead receives their credentials and login link via email.</p>
            </div>

            <div id="step6" className="feature-card">
              <h3>➤ Step 6: RDD Lead Logs In and Requests Team Setup</h3>
              <h4>Steps:</h4>
              <ol>
                <li>RDD Lead logs into RDD Online</li>
                <li>Navigates to Tickets</li>
                <li>
                  Submits a new ticket requesting user profiles for team members (e.g., Delivery
                  Manager, Designer)
                </li>
                <img
                  alt=""
                  className="image_screen"
                  src="/user-docx/img/userCreateManager-admin.png"
                />
                <img
                  alt=""
                  className="image_screen"
                  src="/user-docx/img/userCreateDesigner-admin.png"
                />
              </ol>
              <p>
                The ticket should include all necessary details for each team member including name,
                email, contact number, and assigned role.
              </p>
            </div>

            <div id="step7" className="feature-card">
              <h3>➤ Step 7: SMT Creates Team Member Profiles</h3>
              <h4>Steps:</h4>
              <ol>
                <li>SMT receives the new ticket</li>
                <li>
                  Goes to User Maintenance and creates user profiles for each requested team member
                </li>
                <li>Assigns roles accordingly (e.g., Designer, Delivery Manager)</li>
                <img
                  alt=""
                  className="image_screen"
                  src="/user-docx/img/userCreateManager.png"
                />
                <img
                  alt=""
                  className="image_screen"
                  src="/user-docx/img/userCreateDesigner.png"
                />
              </ol>
              <p>Each team member receives credentials and RDD link automatically.</p>
            </div>

            <div id="step8" className="feature-card">
              <h3>➤ Step 8: RDD Lead Assigns Units to Team</h3>
              <p>
                RDD Lead (also has an SMT role for units maintenance) can now assign specific units
                to each team member (Designer, Delivery Manager).
              </p>
              <img alt="" className="image_screen" src="/user-docx/img/Unit-list add.png" />
              <img alt="" className="image_screen" src="/user-docx/img/edit-unit-list.png" />
              <p>Assigned members will receive notifications about their unit assignments.</p>
            </div>
          </section>

          <section id="dashboard">
            <h2>4. Main Dashboard Overview</h2>
            <p>
              The main dashboard is the central interface users land on upon logging into the RDD
              Online system. It provides users a comprehensive overview of unit statuses and
              interactive navigation tools. This interface is designed to immediately inform users
              of progress, task ownership, and actionable items.
            </p>
            <img alt="" className="image_screen" src="/user-docx/img/dashboard.png" />

            <div id="unit-list" className="feature-card">
              <h3>4.1. Tenant List</h3>
              <ul>
                <li>The Tenant List displays a table of all current tenants or leased units</li>
                <li>
                  Each row in the list represents a unit, and includes metadata such as tenant
                  name, phase, design status, and leasing status
                </li>
                <li>
                  Hovering over or clicking a unit from this list will highlight and center the
                  corresponding unit on the Floor Plan Map
                </li>
                <li>
                  This allows users to navigate from a textual list to a spatial visual quickly
                </li>
              </ul>
            </div>

            <div id="floor-plan" className="feature-card">
              <h3>4.2. Interactive Floor Plan Map (Fit-out Progress Status)</h3>
              <ul>
                <li>The Floor Plan Map is a visual representation of the entire project layout</li>
                <li>Units are plotted on the map and are fully synchronized with the Unit List</li>
                <li>
                  When you hover or click on a unit in the list, the corresponding unit is
                  highlighted on the map
                </li>
                <li>Clicking a unit directly from the map will open that UNIT SPECIFIC PAGE</li>
                <li>The map supports zooming and panning for detailed review of unit positioning</li>
              </ul>

              <h4>COLOR-CODED UNIT STATUS</h4>
              <p>
                The most powerful visual tool of the dashboard is the unit color scheme. Each unit
                on the map is color-coded based on its current design and operational stage:
              </p>
              <ul>
                <li>
                  <div style={{ background: '#ffac82' }} />Pending Design – No action has been
                  taken yet
                </li>
                <li>
                  <div style={{ background: '#c584ff' }} />Under Design – Design process is in
                  progress
                </li>
                <li>
                  <div style={{ background: '#87f6f5' }} />Approved Design – Design approved and
                  ready for next phase
                </li>
                <li>
                  <div style={{ background: '#77ed8b' }} />Unit Handed Over – Unit is ready for
                  tenancy or occupation
                </li>
              </ul>
              <p>
                This provides an immediate visual overview of unit statuses across the entire floor
                plan. Users can quickly assess which units are approved, progressing and which are
                stagnant.
              </p>
            </div>
          </section>

          <section id="unit-specific">
            <h2>5. Unit Specific Page</h2>
            <p>Each unit has a dedicated page where users can:</p>
            <ul>
              <li>View current unit status</li>
              <li>Unit Summary Info</li>
              <li>Task Widget</li>
              <li>View unit process widget (progress overview)</li>
              <li>Chronology Report: Track historical activities of the unit</li>
              <li>Access electronic forms</li>
            </ul>

            <div id="unit-info" className="feature-card">
              <h3>5.1 Unit Info &amp; Tasks</h3>

              <img alt="" className="image_screen" src="/user-docx/img/unitInfo-task.png" />

              <p>
                <strong>Unit Info Widget:</strong> Unit Info provides a concise overview of
                essential details about a tenant and their associated unit. This feature allows
                users—particularly those reviewing submissions—to quickly access key information
                without navigating back to the main dashboard, improving efficiency and workflow.
              </p>

              <h4>Key Benefits:</h4>
              <ul>
                <li>
                  <strong>Quick Reference:</strong> Displays critical tenant and unit details at a
                  glance
                </li>
                <li>
                  <strong>Streamlined Workflow:</strong> Eliminates the need to switch views, saving
                  time during submission reviews
                </li>
                <li>
                  <strong>User-Friendly:</strong> Ensures relevant information is readily available
                  when needed
                </li>
              </ul>

              <p>
                This tool is designed to enhance productivity by delivering immediate access to
                necessary data within the context of your current task.
              </p>

              <p>
                <strong>Tasks Widget:</strong> are assigned based on roles. The Task Widget
                highlights what action each user needs to take.
              </p>
              <ul>
                <li>Click to navigate directly to pending approvals or form actions</li>
                <li>Color indicators reflect urgency/status</li>
              </ul>
            </div>

            <div id="milestones" className="feature-card">
              <h3>5.2 Milestones Widget</h3>
              <p>
                The Milestone Dates As Per The Lease section provides a clear and organized timeline
                of all key milestones. This feature ensures transparency and helps tenants and the
                RDD team track progress efficiently.
              </p>

              <h4>Key Benefits:</h4>
              <ul>
                <li>
                  <strong>Complete Visibility:</strong> Displays all critical lease-related
                  milestones, including deadlines and completion status
                </li>
                <li>
                  <strong>Streamlined Approvals:</strong> Assists the RDD in reviewing and approving
                  tenant submissions promptly, ensuring compliance with lease terms
                </li>
                <li>
                  <strong>Tenant Accountability:</strong> Helps tenants stay on track by highlighting
                  upcoming and overdue tasks
                </li>
              </ul>

              <h4>Who Benefits?</h4>
              <ul>
                <li>
                  <strong>Tenants:</strong> Can monitor their obligations and deadlines to avoid
                  delays
                </li>
                <li>
                  <strong>RDD Team:</strong> Quickly verifies submission timelines and ensures all
                  requirements are met before unit leasing
                </li>
              </ul>

              <p>
                This feature enhances communication and accountability, ensuring a smooth leasing
                process for all parties involved.
              </p>
            </div>

            <div id="process-chart" className="feature-card">
              <h3>5.3 Process Chart Widget &amp; Chronology Report</h3>

              <img alt="" className="image_screen" src="/user-docx/img/processChart.png" />

              <h4>Process Chart</h4>
              <ol>
                <li>Nominate Phase</li>
                <li>Design Phase</li>
                <li>Modulation Phase</li>
                <li>Delivery Phase</li>
              </ol>

              <h4>Status Indicators</h4>
              <ul>
                <li style={{ marginBottom: 5 }}>
                  <span className="status status-active">Active</span> – The current form is open
                  for submission
                </li>
                <li style={{ marginBottom: 5 }}>
                  <span className="status status-inactive">Inactive (Locked)</span> – The form is
                  inaccessible until the preceding form is approved
                </li>
                <li style={{ marginBottom: 5 }}>
                  <span className="status status-approved">Approved (AWC)</span> – The form has been
                  accepted, allowing progression to the next step
                </li>
                <li style={{ marginBottom: 5 }}>
                  <span className="status status-rejected">Rejected (RAR)</span> – The form requires
                  revisions based on RDD feedback; the tenant must resubmit
                </li>
                <li>
                  <span className="status status-pending">Under Review</span> – The RDD is assessing
                  the submission; no further edits or cancellations are allowed
                </li>
              </ul>

              <p>
                The Process Chart Widget is a powerful visual tool that provides an at-a-glance
                overview of a tenant&apos;s submission status across all required forms. Designed as
                a sequential workflow, it ensures that each form must be completed and approved
                before the next one becomes accessible. This feature enhances transparency,
                efficiency, and compliance for both tenants and the Retail Design and Delivery (RDD)
                team.
              </p>

              <h4>Key Features &amp; Benefits</h4>

              <h5>1. Visual Workflow Tracking</h5>
              <ul>
                <li>
                  Displays all forms in a sequential, dependency-based order, ensuring no step is
                  skipped
                </li>
                <li>
                  Provides an intuitive color-coded status system for quick identification of
                  progress
                </li>
              </ul>

              <h5>2. Role-Based Advantages</h5>
              <ul>
                <li>
                  <strong>For Tenants:</strong>
                  <ul>
                    <li>Clearly tracks which forms are pending, approved, or need correction</li>
                    <li>Prevents submission errors by enforcing sequential completion</li>
                  </ul>
                </li>
                <li>
                  <strong>For RDD Team:</strong>
                  <ul>
                    <li>Quickly identifies bottlenecks in the approval process</li>
                    <li>Ensures compliance by enforcing structured workflows</li>
                  </ul>
                </li>
              </ul>

              <h4>Key takeaways:</h4>
              <ul>
                <li>
                  <strong>Prevents Skipped Steps</strong> – Ensures no form is overlooked by
                  enforcing dependencies
                </li>
                <li>
                  <strong>Real-Time Clarity</strong> – Instant visibility into submission status for
                  all stakeholders
                </li>
                <li>
                  <strong>Reduces Delays</strong> – Minimizes back-and-forth by clearly indicating
                  rejected forms with required actions
                </li>
              </ul>
            </div>

            <div id="chronology-report" className="feature-card">
              <h3>Chronology Report</h3>

              <img alt="" className="image_screen" src="/user-docx/img/chronologyReport.png" />

              <h4>Overview</h4>
              <p>
                The Chronology Report provides a detailed, timestamped record of every action,
                submission, and decision for a specific unit—from initial leasing to final handover.
                Designed for dispute resolution, compliance, and reporting, this feature ensures
                full transparency and accountability across all stakeholders.
              </p>

              <h4>Key Features &amp; Functionalities</h4>

              <h5>1. Comprehensive Unit Timeline</h5>
              <ul>
                <li>Sequential log of all milestones, submissions, and approvals</li>
                <li>
                  Includes:
                  <ul>
                    <li>Form submissions (with version history)</li>
                    <li>RDD reviews, approvals, and rejections</li>
                    <li>Tenant resubmissions and corrections</li>
                    <li>Key lease deadlines (e.g., fitout commencement, opening date)</li>
                  </ul>
                </li>
              </ul>

              <h5>2. Dispute-Ready Documentation</h5>
              <ul>
                <li>
                  Legally valid audit trail with:
                  <ul>
                    <li>Timestamps (date/time of every action)</li>
                    <li>User attribution (who performed each action)</li>
                    <li>Comments/feedback from RDD reviewers</li>
                  </ul>
                </li>
              </ul>

              <h5>3. Exportable Summary Reports</h5>
              <ul>
                <li>
                  Generate PDF/Excel reports for:
                  <ul>
                    <li>Legal disputes</li>
                    <li>Tenant performance reviews</li>
                    <li>Internal process audits</li>
                  </ul>
                </li>
                <li>Pre-formatted template for executive summaries</li>
              </ul>
            </div>
          </section>

          <section id="unit-form">
            <h2>6. Unit Specific Form Page</h2>

            <div className="feature-card">
              <p>
                The Unit-Specific Form Page is where tenants electronically submit, track, and
                manage their required forms. Designed for efficiency, compliance, and transparency,
                this page ensures a structured, secure, and user-friendly submission process.
              </p>

              <img alt="" className="image_screen" src="/user-docx/img/unitSpecificForm.png" />

              <h4>Key Features &amp; Functionalities</h4>

              <h5>1. Sequential &amp; Dependency-Based Form Workflow</h5>
              <ul>
                <li>Forms must be completed in the correct order—no skipping ahead</li>
                <li>
                  Ensures compliance with the leasing process by enforcing structured progression
                </li>
              </ul>

              <h5>2. Smart Interactive Form Validation</h5>
              <ul>
                <li>Real-time error detection prevents incomplete or incorrect submissions</li>
                <li>
                  Dynamic status indicators show whether a form is:
                  <ul>
                    <li>Incomplete (missing fields)</li>
                    <li>Ready for Submission (all validations passed)</li>
                    <li>Locked (pending prior form approval)</li>
                  </ul>
                </li>
              </ul>

              <h5>3. Secure Electronic Signatures</h5>
              <ul>
                <li>Draw or upload a signature directly into the form</li>
                <li>Legally validated—ensures the signer&apos;s identity for compliance</li>
                <li>
                  Eliminates printing, signing, and scanning—saving time and reducing errors
                </li>
              </ul>

              <h5>4. File Upload Capabilities</h5>
              <ul>
                <li>Attach supporting documents (e.g., permits, design files, approvals)</li>
                <li>Accepts multiple file formats (PDF, JPG, PNG, etc.)</li>
                <li>
                  <strong>Real-Time Camera Upload</strong>
                  <ul>
                    <li>Capture and upload images instantly using your device&apos;s camera</li>
                    <li>
                      Ideal for:
                      <ul>
                        <li>On-site condition reports</li>
                        <li>Progress photos</li>
                        <li>Damage documentation</li>
                      </ul>
                    </li>
                    <li>Auto-saves to the form with timestamp verification</li>
                  </ul>
                </li>
              </ul>

              <h5>5. Complete Version History &amp; Audit Trail</h5>
              <ul>
                <li>
                  Track every submission, rejection, and comment in chronological order
                </li>
                <li>
                  Full transparency on:
                  <ul>
                    <li>Who submitted/rejected the form</li>
                    <li>When changes were made</li>
                    <li>Reasons for rejection (RDD feedback)</li>
                  </ul>
                </li>
                <li>
                  Critical for disputes &amp; accountability—pinpoints delays and compliance gaps
                </li>
              </ul>

              <h5>6. Extract to PDF (Document &amp; Reporting Ready)</h5>
              <ul>
                <li>Download a finalized PDF of any submitted form</li>
                <li>Perfect for record-keeping, audits, and offline reporting</li>
              </ul>

              <h4>Key takeaways:</h4>
              <ul>
                <li>
                  <strong>No More Paperwork</strong> – Fully digital, eliminating printing and
                  scanning
                </li>
                <li>
                  <strong>Real-Time Compliance</strong> – Smart validation ensures error-free
                  submissions
                </li>
                <li>
                  <strong>Legal-Grade Signatures</strong> – Secure, traceable, and legally binding
                </li>
                <li>
                  <strong>Full Auditability</strong> – Every change is logged for accountability
                </li>
                <li>
                  <strong>PDF Export</strong> – Generate records for archiving
                </li>
              </ul>

              <h4>Who Benefits?</h4>
              <ul>
                <li>
                  <strong>Tenants</strong> – Submit forms faster with guided workflows
                </li>
                <li>
                  <strong>RDD Team</strong> – Review submissions efficiently with clear version
                  tracking
                </li>
                <li>
                  <strong>Legal &amp; Document Controllers</strong> – Maintain secure, auditable
                  records
                </li>
              </ul>
            </div>
          </section>

          <section id="master-tracker">
            <h2>7. Master Tracker</h2>

            <div className="feature-card">
              <h4>Overview</h4>
              <p>
                The Master Tracker Page serves as the command center for the Retail Design and
                Delivery (RDD) team, providing a comprehensive, real-time overview of all unit
                statuses across the project. This powerful dashboard enables quick assessment,
                prioritization, and reporting—streamlining project management from leasing to
                closeout.
              </p>

              <img alt="" className="image_screen" src="/user-docx/img/masterTracker.png" />

              <h4>Key Features &amp; Functionalities</h4>

              <h5>1. Holistic Unit Status Overview</h5>
              <ul>
                <li>
                  View all units in a single dashboard, categorized by:
                  <ul>
                    <li>Leasing Information (Signed PTLF, Lease Execution)</li>
                    <li>Kick-off &amp; Concept Design</li>
                    <li>Detailed Design (MEP, ARCH approvals)</li>
                    <li>Fitout Status (Construction, Inspections)</li>
                    <li>Close-Out Phase (Final Approvals, Handover)</li>
                  </ul>
                </li>
              </ul>

              <h5>2. Intelligent Sorting &amp; Filtering</h5>
              <ul>
                <li>
                  Sort by:
                  <ul>
                    <li>Completion phase</li>
                    <li>Approval status (On Track, Delayed, Overdue)</li>
                    <li>Responsible team member (Tenant, RDD, Contractor)</li>
                  </ul>
                </li>
                <li>
                  Future Enhancement:
                  <ul>
                    <li>Advanced filters (e.g., by date range, risk level)</li>
                    <li>Progress metrics (e.g., % completion, bottleneck analysis)</li>
                  </ul>
                </li>
              </ul>

              <h5>3. Real-Time Progress Tracking</h5>
              <ul>
                <li>Color-coded status indicators</li>
                <li>Hover-over tooltips for quick details</li>
                <li>Drill-down capability to access individual unit forms directly</li>
              </ul>

              <h5>4. Reporting &amp; Export Capabilities</h5>
              <ul>
                <li>Generate custom reports (PDF/Excel) for stakeholder reviews</li>
                <li>Export filtered views (e.g., "All Delayed Units in Fitout Phase")</li>
                <li>Future Enhancement: Automated weekly status digests</li>
              </ul>

              <h4>Key takeaways:</h4>
              <ul>
                <li>
                  <strong>Single Source of Truth</strong> – Eliminates silos by consolidating all
                  unit data in one place
                </li>
                <li>
                  <strong>Actionable Insights</strong> – Instant visibility into delays,
                  bottlenecks, and responsible parties
                </li>
                <li>
                  <strong>Scalable for Large Portfolios</strong> – Works seamlessly whether tracking
                  10 or 500+ units
                </li>
              </ul>

              <h4>Who Benefits Most?</h4>
              <ul>
                <li>
                  <strong>RDD Managers</strong> – Monitor overall project health and resource
                  allocation
                </li>
                <li>
                  <strong>Tenant Coordinators</strong> – Proactively address submission delays
                </li>
                <li>
                  <strong>Leadership Teams</strong> – Access high-level metrics for strategic
                  decisions
                </li>
              </ul>
            </div>
          </section>

          <section id="tools-support">
            <h2>8. Tools, Smart Notifications &amp; Support</h2>

            <div className="feature-card">
              <h4>Overview</h4>
              <p>
                To enhance user experience and efficiency, the software includes collaboration
                tools, automated alerts, and dedicated support features. These ensure smooth
                communication, timely updates, and quick resolution of technical or process-related
                issues.
              </p>

              <div id="notes">
                <h3>1. Notes Tool</h3>
                <img alt="" className="image_screen" src="/user-docx/img/notes.png" />
                <ul>
                  <li>
                    <strong>Personal &amp; Shared Notes:</strong>
                    <ul>
                      <li>Add private notes for reminders or internal comments</li>
                      <li>Share notes with team members for collaboration</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Attach to Units/Forms:</strong> Link notes to specific units or forms
                    for context
                  </li>
                  <li>
                    <strong>Searchable Archive:</strong> Quickly retrieve past notes by keyword,
                    date, or author
                  </li>
                </ul>
              </div>

              <div id="notifications">
                <h3>2. Smart Notifications (Real-Time Alerts)</h3>
                <img alt="" className="image_screen" src="/user-docx/img/notifications.png" />
                <ul>
                  <li>
                    <strong>Automated Triggers:</strong> Notifications are sent for:
                    <ul>
                      <li>Account activity (e.g., new user access, password changes)</li>
                      <li>Form actions (submissions, rejections, approvals)</li>
                      <li>Deadline reminders (e.g., upcoming milestones, overdue tasks)</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Multi-Channel Delivery:</strong>
                    <ul>
                      <li>In-app notifications (with "Mark as Read" options)</li>
                      <li>Email alerts (with direct links to relevant pages)</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Customizable Preferences:</strong> Users choose which alerts to receive
                  </li>
                </ul>
              </div>

              <div id="tickets">
                <h3>3. Ticketing System (Dedicated Support)</h3>
                <ul>
                  <li>
                    <strong>Submit Tickets For:</strong>
                    <ul>
                      <li>Technical issues (e.g., bugs, access problems)</li>
                      <li>Process questions (e.g., RDD workflow clarifications)</li>
                      <li>Feature requests (e.g., suggested improvements)</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Ticket Management:</strong>
                    <ul>
                      <li>Status tracking (Open / In Progress / Resolved)</li>
                      <li>Priority tagging (Low/Medium/High/Critical)</li>
                      <li>
                        SMT responses (Software Management Team replies with solutions)
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Audit Trail:</strong> Full history of ticket communications
                  </li>
                </ul>
              </div>

              <h4>Why These Features Stand Out</h4>
              <ul>
                <li>
                  <strong>Proactive Updates</strong> – Never miss critical deadlines with smart
                  alerts
                </li>
                <li>
                  <strong>Seamless Collaboration</strong> – Notes reduce back-and-forth emails
                </li>
                <li>
                  <strong>Accountable Support</strong> – Ticketing system ensures no request is
                  overlooked
                </li>
                <li>
                  <strong>User-Centric Design</strong> – Customizable notifications reduce inbox
                  clutter
                </li>
              </ul>

              <h4>Who Benefits Most?</h4>
              <ul>
                <li>
                  <strong>Tenants</strong> – Get instant updates on submissions without manual
                  checks
                </li>
                <li>
                  <strong>RDD Team</strong> – Share internal notes and flag urgent issues
                </li>
                <li>
                  <strong>Admins</strong> – Resolve technical problems via tracked tickets
                </li>
                <li>
                  <strong>Leadership</strong> – Monitor support trends (e.g., recurring tickets)
                </li>
              </ul>

              <h4>Example Workflow:</h4>
              <ol>
                <li>A tenant submits a Design Approval Form</li>
                <li>Smart Notifications alert the RDD reviewer instantly</li>
                <li>
                  The reviewer adds a shared note: "MEP drawings missing – notify tenant"
                </li>
                <li>
                  The tenant fixes the issue but encounters a system bug
                </li>
                <li>They submit a ticket, and SMT resolves it within 2 hours</li>
              </ol>

              <p>
                These tools transform the software from a passive platform into an active,
                collaborative workspace—keeping everyone aligned and informed.
              </p>

              <div className="note-box">
                <p>
                  <strong>Note:</strong> Notifications can be muted during non-business hours if
                  needed.
                </p>
              </div>
            </div>
          </section>

          <section id="faqs">
            <h2>Frequently Asked Questions</h2>

            <div className="faq-section">
              <div className="faq-item">
                <div className="faq-question">How to onboard tenant to RDD online?</div>
                <div className="faq-answer">
                  <div className="faq-answer-content">
                    <p>
                      The tenant onboarding process begins when the leasing department sends a
                      physical <strong>Proposal To Lease Form (PTLF)</strong> to the RDD Lead via
                      email. The RDD Lead then initiates the process by creating a ticket addressed
                      to the Software Management Team (SMT) to register the PTLF in the system.
                    </p>

                    <div className="note-box">
                      <p>
                        <strong>Note:</strong> The SMT exclusively handles PTLF registration to
                        ensure data accuracy and prevent input errors. Subsequent forms may be
                        completed by both the RDD Lead and the tenant.
                      </p>
                    </div>

                    <p>
                      <strong>Onboarding Workflow:</strong>
                    </p>
                    <ol>
                      <li>The SMT receives the registration request notification</li>
                      <li>
                        SMT accesses the tenant management module and selects the "+" button
                        adjacent to the tenant list header
                      </li>
                      <li>
                        The system displays the PTLF form for SMT completion
                      </li>
                      <li>
                        Upon submission, the system automatically generates the tenant&apos;s
                        initial profile and adds it to the tenant directory
                      </li>
                      <li>
                        The RDD Lead receives a system notification confirming ticket resolution
                      </li>
                    </ol>
                  </div>
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">
                  What is the complete workflow (SOP) to achieve &quot;Open for Trade&quot; status
                  for a tenant?
                </div>
                <div className="faq-answer">
                  <div className="faq-answer-content">
                    <p>
                      <strong>Process Overview:</strong>
                    </p>
                    <p>
                      The &quot;Open for Trade&quot; designation requires completion of all five
                      phases in the tenant lifecycle process:
                    </p>

                    <p>
                      <strong>Initial Setup:</strong>
                    </p>
                    <ol>
                      <li>
                        The RDD Lead assigns team members (RDD Manager, Designer, and MEP) by
                        submitting a ticket requesting:
                        <ul>
                          <li>Account creation for new team members</li>
                          <li>Tenant assignment for existing team members</li>
                        </ul>
                      </li>
                      <li>
                        The SMT processes the request by:
                        <ul>
                          <li>Verifying existing accounts</li>
                          <li>Creating new accounts when necessary</li>
                          <li>Assigning the appropriate tenant relationships</li>
                        </ul>
                      </li>
                      <li>
                        System notifications are automatically generated:
                        <ul>
                          <li>New accounts receive credentials via email</li>
                          <li>
                            Existing accounts receive in-app notifications of tenant assignment
                          </li>
                        </ul>
                      </li>
                    </ol>

                    <ul className="phase-list">
                      <li className="phase-item">
                        <div className="phase-title">Phase 1: Initiation</div>
                        <ul className="phase-forms">
                          <li>PTLF (pre-registered by SMT)</li>
                          <li>Fitout Milestones documentation</li>
                          <li>Kick-off Meeting Invitation</li>
                          <li>
                            FORM02A (Tenant Appointed Representative Approval)
                            <span className="note-highlight">
                              {' '}
                              Submission triggers automatic ticket generation for SMT to create TAR
                              accounts. The system notifies RDD leadership upon completion.
                            </span>
                          </li>
                          <li>Minutes of Meeting documentation</li>
                        </ul>
                      </li>

                      <li className="phase-item">
                        <div className="phase-title">Phase 2: Design</div>
                        <div>
                          <strong>Concept Design Requirements:</strong>
                        </div>
                        <ul className="phase-forms">
                          <li>Tenant-side Designer nomination</li>
                          <li>Concept Design submission (Form 04)</li>
                          <li>Tenant Variation request (Form 07 - optional)</li>
                        </ul>
                        <div>
                          <strong>Technical Design Requirements:</strong>
                        </div>
                        <ul className="phase-forms">
                          <li>Architectural Detail Design (Form 05)</li>
                          <li>MEP Detail Design (Form 06)</li>
                          <li>Material samples approval</li>
                          <li>Tenant-side Contractor nomination (Form 02)</li>
                          <li>Hoarding graphics submission</li>
                        </ul>
                      </li>

                      <li className="phase-item">
                        <div className="phase-title">Phase 3: Mobilization</div>
                        <ul className="phase-forms">
                          <li>Civil Defense Drawing approval</li>
                          <li>Pre-mobilization requirements (Form 09)</li>
                          <li>Joint Site Handover Inspection (Form 08)</li>
                          <li>NOC for Tenant Mobilization (Form 9a)</li>
                          <li>Hoarding Installation confirmation</li>
                        </ul>
                      </li>

                      <li className="phase-item">
                        <div className="phase-title">Phase 4: Delivery</div>
                        <ul className="phase-forms">
                          <li>Work Inspection certification (Form 10)</li>
                          <li>Civil Defense NOC clearance</li>
                          <li>Ceiling Closure Inspection (Form 11)</li>
                          <li>Services Connection Request (Form 12)</li>
                          <li>MEP Inspection Report (Form 14)</li>
                          <li>Architectural Inspection Report (Form 15)</li>
                        </ul>
                      </li>

                      <li className="phase-item">
                        <div className="phase-title">Phase 5: Close Out</div>
                        <ul className="phase-forms">
                          <li>Authority Completion Certificates</li>
                          <li>Architectural Final Snag List (Form 16)</li>
                          <li>MEP Final Snag List (Form 17)</li>
                          <li>Close-out Documentation (Form 18)</li>
                          <li>Tenant Merchandise approval</li>
                          <li>Permission to Trade authorization (Form 19)</li>
                          <li>Hoarding Removal confirmation</li>
                        </ul>
                        <p>
                          The system automatically updates the <strong>“OPEN FOR TRADE”</strong>{' '}
                          status indicator to green upon verification of all requirements,
                          signifying the tenant&apos;s readiness for business operations.
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <div className="scroll-top" id="scrollTop" title="Back to top">
        ↑
      </div>
    </>
  );
}
