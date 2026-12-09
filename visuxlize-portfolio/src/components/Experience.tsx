import React from 'react';
import { motion } from 'framer-motion';

type TimelineType = 'work' | 'education';

type TimelineItem = {
  type: TimelineType;
  role: string;
  company: string;
  period: string;
  current: boolean;
  bullets: string[];
  tags: string[];
};

const items: TimelineItem[] = [
  {
    type: 'work',
    role: 'Founder & Sole Developer',
    company: 'Edge Pro (mlbedgepro.dev)',
    period: 'Remote · July 2026 – Present',
    current: true,
    bullets: [
      'Founded and single-handedly build Edge Pro, a live sports analytics platform, started as an MLB prediction tool and expanded into NBA, NFL and 10 soccer leagues, with MLB and WNBA tools switching back on each season',
      'Designed the projection logic: matchup-adjusted player projections graded against real DraftKings prop lines, each with a hit probability, letter grade and the reasons behind the lean (opposing defense, game total, game script)',
      'Built line-movement tracking from open to current and live game trackers that refresh every 30 seconds, an NFL drive tracker, NBA shot chart and a soccer match center with xG and live win probability, plus an Edge Power ranking',
      'Run the business end to end: Free, Fan ($4.99/mo) and Pro ($14.99/mo) tiers with free trials on Stripe billing, Clerk auth, 21+ and responsible-gambling compliance, a public results page, and a React Native iOS app in development',
    ],
    tags: ['Founder', 'Next.js', 'Stripe', 'Clerk', 'React Native', 'DraftKings odds'],
  },
  {
    type: 'work',
    role: 'Store Manager',
    company: 'Brooklinen',
    period: 'Williamsburg, Brooklyn · November 2025 – Present',
    current: true,
    bullets: [
      "Run day-to-day operations for the Williamsburg store: staffing and scheduling, sales goals, team development, and daily performance recaps to leadership",
      "Exceeded the 2025 annual budget and raised the store's Google review score from 3.8 to 4.0 stars",
      'Consolidated 5–6 disconnected Google Sheets into two automated Google Apps Script systems, a daily Wake Up Call sheet and a Scheduling Tool, now running at all 8 Brooklinen stores and saving 5+ hours of manual entry per week',
      'Built the Scheduling Tool with dynamic layout detection, an RTO request workflow and Google Calendar sync, plus an inventory transfers and returns tracker with an HTML modal interface',
    ],
    tags: ['Google Apps Script', 'Operations', 'Automation'],
  },
  {
    type: 'work',
    role: 'Freelance Web Developer',
    company: 'Self-Employed',
    period: 'New York, NY · December 2025 – Present',
    current: true,
    bullets: [
      "Headz Ain't Ready (Jackson Heights barbershop): built a booking platform and POS component with Next.js, Supabase and Square payments, and delivered a client handoff packet",
      'Savage Entertainment & Hospitality: built a DJ booking site with Square checkout, plus SEO and Google Search Console setup',
    ],
    tags: ['Next.js', 'Supabase', 'Square'],
  },
  {
    type: 'work',
    role: 'Operations Manager → Branch Manager',
    company: 'New Castle Metal',
    period: 'New York, NY · June 2024 – October 2025',
    current: false,
    bullets: [
      'Led a team of 8 fabricators across multiple commercial projects at once, owning timelines, budgets and quality',
      "Introduced Monday.com and mapped every project from client intake through workshop to delivery, replacing tracking that lived in people's heads",
      'Built quality-control procedures that improved product quality 30% and raised client satisfaction 40% through clearer communication and reliable timelines',
    ],
    tags: ['Operations', 'Monday.com', 'Process Design'],
  },
  {
    type: 'work',
    role: 'Keyholder → Store Manager',
    company: 'Framebridge',
    period: 'Manhattan, NY · August 2020 – June 2024',
    current: false,
    bullets: [
      'Led our 16th store to $1 million in sales in under a year',
      'Owned staffing, scheduling, recruiting and payroll across the NY metro area, beating payroll goals year over year',
      "Helped launch the company's Shopify retail tool as a temporary software engineer alongside the retail, engineering and product teams",
    ],
    tags: ['Retail Leadership', 'Shopify', 'Team Management'],
  },
  {
    type: 'education',
    role: 'B.S. Software Development',
    company: 'DeVry University',
    period: 'Expected December 2026',
    current: true,
    bullets: [
      'Full-stack development and secure software engineering; capstone: a full-stack maintenance management system built with React 18, Django REST and PostgreSQL',
    ],
    tags: ['Full-Stack', 'Software Engineering'],
  },
  {
    type: 'education',
    role: 'A.S. IT & Networking (Honors)',
    company: 'DeVry University',
    period: '',
    current: false,
    bullets: ['Foundation in networking, IT infrastructure, and systems administration'],
    tags: ['Networking', 'IT Infrastructure'],
  },
  {
    type: 'education',
    role: 'B-Tech, Architecture',
    company: 'CUNY City Tech',
    period: '2016 – 2020',
    current: false,
    bullets: [
      'Spatial thinking, design principles, and project management that now inform how I approach software design',
    ],
    tags: ['Design Thinking', 'Project Management'],
  },
  {
    type: 'education',
    role: 'Certifications',
    company: 'Google UX Design · MIT UX/UI',
    period: '',
    current: false,
    bullets: [
      'User experience research, interface design, and design-thinking training applied across product and client work',
    ],
    tags: ['UX Research', 'Design Systems'],
  },
];

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="section-container"
      aria-label="Experience and education"
    >
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="eyebrow">MY PATH</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
          Experience &amp;{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
            Education
          </span>
        </h2>
      </motion.header>

      <div className="relative">
        <div
          className="absolute top-1 bottom-0 left-[7px] w-px"
          style={{
            background:
              'linear-gradient(to bottom, rgba(6,182,212,0.5), rgba(168,85,247,0.35) 50%, var(--border))',
          }}
          aria-hidden
        />

        <ul className="relative list-none p-0">
          {items.map((item, index) => (
            <motion.li
              key={`${item.role}-${item.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group relative pl-8 pb-10 transition-transform duration-300 last:pb-0 hover:translate-x-1"
            >
              {item.current && (
                <span
                  className="absolute top-1 left-0 h-4 w-4 animate-glow-pulse rounded-full bg-primary/40 blur-[3px]"
                  aria-hidden
                />
              )}
              <div
                className={`absolute top-1 left-0 h-4 w-4 rounded-full border-2 transition-colors duration-300 ${
                  item.current
                    ? 'border-primary bg-primary/30 shadow-[0_0_12px_rgba(6,182,212,0.6)]'
                    : 'border-[var(--border)] bg-[var(--bg)] group-hover:border-primary/60'
                }`}
                aria-hidden
              />
              <h3 className="font-display text-base font-semibold text-slate-900 transition-colors duration-300 group-hover:text-primary dark:text-white dark:group-hover:text-primary-light">
                {item.role}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <span>{item.company}</span>
                {item.period && (
                  <>
                    <span aria-hidden className="text-slate-400">
                      ·
                    </span>
                    <span>{item.period}</span>
                  </>
                )}
              </div>
              <ul className="mt-2 space-y-1">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="text-sm text-slate-600 dark:text-slate-400"
                  >
                    <span className="mr-1.5 text-slate-400">–</span>
                    {bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
