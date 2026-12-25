import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SearchIcon, CloseIcon } from '../components/icons';
import { dispatchOpenOnboarding } from '../components/OnboardingModal';
import { useSession } from '../contexts/SessionContext';

type GuideRoleFilter = 'all' | 'student' | 'teacher';

interface GuideSection {
  id: string;
  stepNumber: string;
  title: string;
  roles: ('student' | 'teacher')[];
  keywords: string;
  actionLabel: string;
  actionPath: string;
  steps: { lead: string; body: string }[];
  callout?: { tone: 'ink' | 'gold'; lead: string; body: string };
}

interface GuideFaqItem {
  id: string;
  question: string;
  answer: string;
  roles: ('student' | 'teacher')[];
  keywords: string;
}

const GUIDE_TOPICS = [
  {
    id: 'guide-sec-feed',
    num: '01',
    badge: 'All roles',
    badgeClass: 'role-pill--student',
    title: 'Feed, Tabs and Search',
    summary:
      'Switch between Latest, Announcements, and Top, filter categories, and search posts or members.',
  },
  {
    id: 'guide-sec-posting',
    num: '02',
    badge: 'Student',
    badgeClass: 'role-pill--student',
    title: 'Posts, Themes and Anonymous Mode',
    summary:
      'Attach photos or PDF handouts, style short updates as posters, or ask questions anonymously.',
  },
  {
    id: 'guide-sec-announcements',
    num: '03',
    badge: 'Teacher',
    badgeClass: 'role-pill--teacher',
    title: 'Pinned Faculty Announcements',
    summary:
      'Pin official course updates to the top of Latest and reply with your verified Teacher badge.',
  },
  {
    id: 'guide-sec-alerts',
    num: '04',
    badge: 'All roles',
    badgeClass: 'role-pill--student',
    title: 'Reactions, Alerts and Appearance',
    summary:
      'Jump straight to active threads from Notifications, update your profile, and toggle Cork or Charcoal.',
  },
];

const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'guide-sec-feed',
    stepNumber: 'Step 01',
    title: 'Navigate the Feed, Categories and Search',
    roles: ['student', 'teacher'],
    keywords:
      'feed tabs latest announcements top category college activities general extracurricular search community directory',
    actionLabel: 'Go to Feed',
    actionPath: '/feed',
    steps: [
      {
        lead: 'Switch feed views:',
        body: 'Use Latest to see pinned faculty notices first followed by newest posts, Announcements for faculty notices only, or Top to sort by most likes.',
      },
      {
        lead: 'Filter by category:',
        body: 'Pick College Activities, General, or Extracurricular in the left rail (or the horizontal category chips on mobile).',
      },
      {
        lead: 'Search across the wall:',
        body: 'Type keywords, course codes, or member names in the top search bar to filter posts immediately.',
      },
    ],
    callout: {
      tone: 'ink',
      lead: 'Community directory:',
      body: 'Click any member in the right sidebar (or the Community icon on mobile) to inspect their profile, office hours, and public posts.',
    },
  },
  {
    id: 'guide-sec-posting',
    stepNumber: 'Step 02',
    title: 'Create Posts, Use Poster Themes and Post Anonymously',
    roles: ['student'],
    keywords:
      'create post student anonymous theme poster photo pdf attachment upload study group',
    actionLabel: 'Create Post',
    actionPath: '/create',
    steps: [
      {
        lead: 'Open the composer:',
        body: 'Click + New Post in the top bar, use the inline composer above the feed, or open the Create Post page.',
      },
      {
        lead: 'Choose Public or Anonymous:',
        body: 'Keep your name visible for study groups and project showcases, or enable Anonymous when asking candid questions.',
      },
      {
        lead: 'Add visuals or handouts:',
        body: 'Attach up to 4 images or files, or select a framed poster theme for short text updates so they stand out on the board.',
      },
      {
        lead: 'Tag the right category:',
        body: 'Assign College Activities, General, or Extracurricular before publishing.',
      },
    ],
    callout: {
      tone: 'gold',
      lead: 'Moderation note:',
      body: 'Anonymous posts hide your name and avatar from everyone on the wall, while department administrators retain moderation oversight.',
    },
  },
  {
    id: 'guide-sec-announcements',
    stepNumber: 'Step 03',
    title: 'Publish Pinned Faculty Announcements and Guide Threads',
    roles: ['teacher'],
    keywords:
      'teacher faculty announcement pinned badge exam schedule lab room pdf handout reply',
    actionLabel: 'Draft Announcement',
    actionPath: '/create',
    steps: [
      {
        lead: 'Enable Announcement mode:',
        body: 'In the composer, turn on Faculty Announcement (or click the Announcement shortcut above the feed).',
      },
      {
        lead: 'Attach schedules or handouts:',
        body: 'Include mechanics PDFs, seating plans, or lab room updates directly inside the announcement card.',
      },
      {
        lead: 'Automatic top placement:',
        body: 'Pinned announcements display taped corners, a gold banner, and your Teacher badge, staying above regular posts in Latest and under the Announcements tab.',
      },
      {
        lead: 'Answer student threads:',
        body: 'Reply directly under announcements or anonymous student questions and react with 👏 or 💡 to highlight useful peer answers.',
      },
    ],
    callout: {
      tone: 'ink',
      lead: 'Faculty attribution:',
      body: 'Teacher accounts cannot post anonymously so students can always verify official class notices.',
    },
  },
  {
    id: 'guide-sec-alerts',
    stepNumber: 'Step 04',
    title: 'Track Notifications, Update Profile and Switch Themes',
    roles: ['student', 'teacher'],
    keywords:
      'notifications alerts likes reactions comments share link profile dark mode light cork charcoal theme appearance',
    actionLabel: 'View Alerts',
    actionPath: '/notifications',
    steps: [
      {
        lead: 'React & share:',
        body: 'Like posts, toggle quick emoji reactions (🔥, 👏, 💡), open inline comment threads, or click Share to copy a direct post URL.',
      },
      {
        lead: 'Follow alerts:',
        body: 'Open the bell popover for recent activity or visit Notifications to filter Unread items. Clicking any alert scrolls straight to that post and highlights it.',
      },
      {
        lead: 'Complete your profile:',
        body: 'Add a short bio, block/program (students), or room number and consultation hours (teachers) via Edit Profile.',
      },
      {
        lead: 'Pick your board appearance:',
        body: 'Open your Account Menu (or mobile drawer) to switch between System default, Light (Cork board), and Dark (Charcoal).',
      },
    ],
  },
];

const GUIDE_FAQS: GuideFaqItem[] = [
  {
    id: 'faq-anonymous',
    question: 'Who can see my name when I post anonymously?',
    answer:
      'Other students and teachers only see "Anonymous Student" with a neutral avatar. Your identity is never displayed on the feed or your public profile; only authorized CCIT administrators can view author records in Admin Activity for moderation.',
    roles: ['student'],
    keywords: 'anonymous who can see identity student moderation',
  },
  {
    id: 'faq-roles',
    question: "Why can't teachers post anonymously or students pin announcements?",
    answer:
      'Role rules keep official campus notices trustworthy. Teacher posts always show the verified Teacher badge and can be pinned as Announcements, while Anonymous posting is reserved for students asking questions or sharing candid feedback.',
    roles: ['teacher'],
    keywords: 'teacher anonymous why disabled faculty pin announcement student',
  },
  {
    id: 'faq-poster',
    question: 'When does a post appear as a framed poster card?',
    answer:
      'Selecting a styled theme turns short text-only posts into a centered bulletin poster. If your post exceeds the poster character limit or includes photos or file attachments, CCIT Wall switches to the standard card layout so everything stays readable.',
    roles: ['student', 'teacher'],
    keywords: 'poster theme length characters images attachment card',
  },
  {
    id: 'faq-replay',
    question: 'Can I reopen the 4-step welcome tour after closing it?',
    answer:
      'Yes. Click "Replay 4-step tour" at the top of this User Guide page, or open your Account Menu in the top-right corner and choose "Replay welcome tour" anytime.',
    roles: ['student', 'teacher'],
    keywords: 'replay tour onboarding modal welcome again',
  },
];

const CAPABILITY_ROWS = [
  { feature: 'Public posts, photos & file attachments', student: 'Available', teacher: 'Available', studentOk: true, teacherOk: true },
  { feature: 'Anonymous posting (identity hidden on feed)', student: 'Available', teacher: 'Always attributed', studentOk: true, teacherOk: false },
  { feature: 'Pinned Faculty Announcements', student: 'View only', teacher: 'Pin to top', studentOk: false, teacherOk: true },
  { feature: 'Poster theme cards', student: 'Available', teacher: 'Available', studentOk: true, teacherOk: true },
  { feature: 'Likes, emoji reactions, comments & share links', student: 'Available', teacher: 'Available', studentOk: true, teacherOk: true },
];

const Guide: React.FC = () => {
  const { user } = useSession();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialRoleParam = searchParams.get('role');
  const [roleFilter, setRoleFilter] = useState<GuideRoleFilter>(
    initialRoleParam === 'student' || initialRoleParam === 'teacher' ? initialRoleParam : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [allFaqsExpanded, setAllFaqsExpanded] = useState(false);

  const faqAccordionId = useId();
  const faqHeadingId = useId();
  const faqAccordionRef = useRef<HTMLElement>(null);

  // Sync role filter if navigated here via /guide?role=...
  useEffect(() => {
    const param = searchParams.get('role');
    if (param === 'student' || param === 'teacher') {
      setRoleFilter(param);
    }
  }, [searchParams]);

  const handleRoleChange = (nextRole: GuideRoleFilter) => {
    setRoleFilter(nextRole);
    const nextParams = new URLSearchParams(searchParams);
    if (nextRole === 'all') {
      nextParams.delete('role');
    } else {
      nextParams.set('role', nextRole);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const showComparisonTable = useMemo(() => {
    if (!normalizedQuery) return true;
    const text =
      'student teacher capabilities permissions roles comparison anonymous announcement pin badge poster reactions comments';
    return text.includes(normalizedQuery);
  }, [normalizedQuery]);

  const visibleSections = useMemo(() => {
    return GUIDE_SECTIONS.filter((section) => {
      const roleMatch = roleFilter === 'all' || section.roles.includes(roleFilter);
      if (!roleMatch) return false;
      if (!normalizedQuery) return true;
      const haystack = `${section.title} ${section.keywords} ${section.steps
        .map((s) => `${s.lead} ${s.body}`)
        .join(' ')} ${section.callout ? `${section.callout.lead} ${section.callout.body}` : ''}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery, roleFilter]);

  const visibleFaqs = useMemo(() => {
    return GUIDE_FAQS.filter((faq) => {
      const roleMatch = roleFilter === 'all' || faq.roles.includes(roleFilter);
      if (!roleMatch) return false;
      if (!normalizedQuery) return true;
      const haystack = `${faq.question} ${faq.answer} ${faq.keywords}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery, roleFilter]);

  const syncFaqToggleAllState = () => {
    const accordion = faqAccordionRef.current;
    if (!accordion) return;
    const items = Array.from(accordion.querySelectorAll<HTMLDetailsElement>('details'));
    setAllFaqsExpanded(items.length > 0 && items.every((d) => d.open));
  };

  const toggleAllFaqs = () => {
    const accordion = faqAccordionRef.current;
    if (!accordion) return;
    const items = Array.from(accordion.querySelectorAll<HTMLDetailsElement>('details'));
    const shouldExpand = !allFaqsExpanded;
    items.forEach((details) => {
      details.open = shouldExpand;
    });
    setAllFaqsExpanded(shouldExpand && items.length > 0);
  };

  // Native Invoker Command listener (--toggle-all) + toggle capture sync (modern-web-guidance: accordion)
  useEffect(() => {
    const accordion = faqAccordionRef.current;
    if (!accordion) return;

    const handleCommand = (event: Event) => {
      const cmdEvent = event as Event & { command?: string };
      if (cmdEvent.command !== '--toggle-all') return;
      const items = Array.from(accordion.querySelectorAll<HTMLDetailsElement>('details'));
      const currentlyAllOpen = items.length > 0 && items.every((d) => d.open);
      const shouldExpand = !currentlyAllOpen;
      items.forEach((details) => {
        details.open = shouldExpand;
      });
      setAllFaqsExpanded(shouldExpand && items.length > 0);
    };

    const handleToggle = (event: Event) => {
      if ((event.target as HTMLElement)?.tagName !== 'DETAILS') return;
      const items = Array.from(accordion.querySelectorAll<HTMLDetailsElement>('details'));
      setAllFaqsExpanded(items.length > 0 && items.every((d) => d.open));
    };

    accordion.addEventListener('command', handleCommand, { capture: true });
    accordion.addEventListener('toggle', handleToggle, { capture: true });
    return () => {
      accordion.removeEventListener('command', handleCommand, { capture: true });
      accordion.removeEventListener('toggle', handleToggle, { capture: true });
    };
  }, []);

  useEffect(() => {
    syncFaqToggleAllState();
  }, [visibleFaqs]);

  const handleToggleAllClick = () => {
    // When native invoker commands are supported, the command listener handles it
    if (typeof HTMLButtonElement !== 'undefined' && 'commandForElement' in HTMLButtonElement.prototype) {
      return;
    }
    toggleAllFaqs();
  };

  const handleTopicJump = (sectionId: string) => {
    const isCurrentlyVisible = visibleSections.some((s) => s.id === sectionId);
    if (!isCurrentlyVisible) {
      setRoleFilter('all');
      setSearchQuery('');
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('role');
      setSearchParams(nextParams, { replace: true });
    }
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleReplayTour = () => {
    const tourRole =
      roleFilter === 'student' || roleFilter === 'teacher'
        ? roleFilter
        : user?.role === 'student'
        ? 'student'
        : 'teacher';
    dispatchOpenOnboarding(tourRole);
  };

  const hasAnyResults = showComparisonTable || visibleSections.length > 0 || visibleFaqs.length > 0;

  return (
    <section className="guide-page" aria-label="CCIT Wall User Guide">
      {/* Hero Card */}
      <article className="paper paper--taped guide-hero">
        <div className="guide-hero__top">
          <div>
            <span className="stamp stamp--gold">Campus Handbook</span>
            <h1 className="guide-hero__title">CCIT Wall User Guide</h1>
            <p className="guide-hero__sub">
              Step-by-step reference for NU Manila CCIT students and teachers. Filter by role,
              search any feature, or replay the 4-step welcome tour anytime.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--gold shell-btn-sm"
            onClick={handleReplayTour}
          >
            Replay 4-step tour
          </button>
        </div>

        <div className="guide-hero__controls">
          <div className="segmented-tabs" role="tablist" aria-label="Filter guide by role">
            <button
              type="button"
              role="tab"
              aria-selected={roleFilter === 'all'}
              onClick={() => handleRoleChange('all')}
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={roleFilter === 'student'}
              onClick={() => handleRoleChange('student')}
            >
              Student
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={roleFilter === 'teacher'}
              onClick={() => handleRoleChange('teacher')}
            >
              Teacher
            </button>
          </div>

          <div className="guide-search-wrap">
            <SearchIcon size={15} className="guide-search-wrap__icon" aria-hidden="true" />
            <input
              type="search"
              className="input guide-search-input"
              placeholder="Search guide (e.g. anonymous, pin, PDF, dark mode)..."
              aria-label="Search user guide topics"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="guide-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear guide search"
              >
                <CloseIcon size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Quick-Jump Topic Cards */}
      <div className="guide-topic-grid" aria-label="Quick topic jumps">
        {GUIDE_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            className="paper guide-topic-card"
            onClick={() => handleTopicJump(topic.id)}
          >
            <div className="guide-topic-card__top">
              <span className="guide-topic-card__num">{topic.num}</span>
              <span className={`role-pill ${topic.badgeClass}`}>{topic.badge}</span>
            </div>
            <h3>{topic.title}</h3>
            <p>{topic.summary}</p>
          </button>
        ))}
      </div>

      {/* Capabilities Comparison Table */}
      {showComparisonTable && (
        <article className="paper guide-compare-card">
          <div>
            <h2 className="guide-compare-card__title">Student vs. Teacher Capabilities</h2>
            <p className="guide-compare-card__sub">
              Quick look at what each role can publish and manage on CCIT Wall.
            </p>
          </div>
          <div className="guide-compare-table-wrap">
            <table className="guide-compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Student</th>
                  <th>Teacher</th>
                </tr>
              </thead>
              <tbody>
                {CAPABILITY_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td>
                      <strong>{row.feature}</strong>
                    </td>
                    <td>
                      <span
                        className={`guide-check ${
                          row.studentOk ? 'guide-check--yes' : 'guide-check--no'
                        }`}
                      >
                        {row.studentOk ? '✓' : '—'} {row.student}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`guide-check ${
                          row.teacherOk ? 'guide-check--yes' : 'guide-check--no'
                        }`}
                      >
                        {row.teacherOk ? '✓' : '—'} {row.teacher}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      )}

      {/* Empty Search State */}
      {!hasAnyResults && (
        <div className="paper page-empty-state">
          <h3 className="page-empty-state__title">No matching guide sections</h3>
          <p className="page-empty-state__sub">
            Try a shorter keyword or switch the role filter back to All.
          </p>
          <button
            type="button"
            className="btn btn--ghost shell-btn-sm"
            onClick={() => {
              setSearchQuery('');
              handleRoleChange('all');
            }}
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Detailed Walkthrough Sections */}
      {visibleSections.map((section) => (
        <article key={section.id} id={section.id} className="paper guide-section">
          <div className="guide-section__head">
            <div>
              <div className="guide-section__eyebrow">
                <span className="guide-topic-card__num">{section.stepNumber}</span>
                {section.roles.includes('student') && (
                  <span className="role-pill role-pill--student">Student</span>
                )}
                {section.roles.includes('teacher') && (
                  <span className="role-pill role-pill--teacher">Teacher</span>
                )}
              </div>
              <h2>{section.title}</h2>
            </div>
            <button
              type="button"
              className="btn btn--ghost shell-btn-sm"
              onClick={() => navigate(section.actionPath)}
            >
              {section.actionLabel}
            </button>
          </div>

          <ol className="guide-steps-list">
            {section.steps.map((step) => (
              <li key={step.lead}>
                <strong>{step.lead}</strong> {step.body}
              </li>
            ))}
          </ol>

          {section.callout && (
            <div
              className={`guide-callout ${
                section.callout.tone === 'gold' ? 'guide-callout--gold' : ''
              }`}
            >
              <strong>{section.callout.lead}</strong> {section.callout.body}
            </div>
          )}
        </article>
      ))}

      {/* Expandable FAQ Accordion (modern-web-guidance: accordion) */}
      {visibleFaqs.length > 0 && (
        <section
          ref={faqAccordionRef}
          id={faqAccordionId}
          className="paper guide-faq-card accordion"
          aria-labelledby={faqHeadingId}
        >
          <div className="guide-faq__head">
            <h2 id={faqHeadingId}>Frequently Asked Questions</h2>
            <button
              type="button"
              className="btn btn--ghost shell-btn-sm"
              aria-expanded={allFaqsExpanded}
              onClick={handleToggleAllClick}
              {...({ commandfor: faqAccordionId, command: '--toggle-all' } as Record<
                string,
                string
              >)}
            >
              <span className="expand">Expand all</span>
              <span className="collapse">Collapse all</span>
            </button>
          </div>

          <div className="guide-faq-list">
            {visibleFaqs.map((faq) => (
              <details key={faq.id}>
                <summary>{faq.question}</summary>
                <div className="guide-faq-answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default Guide;
