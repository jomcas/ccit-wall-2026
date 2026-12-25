import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CloseIcon } from './icons';
import { authService } from '../services/api';
import { useSession } from '../contexts/SessionContext';
import guideStudentBrowse from '../assets/avatars/guide-student-browse.webp';
import guideStudentCompose from '../assets/avatars/guide-student-compose.webp';
import guideStudentReact from '../assets/avatars/guide-student-react.webp';
import guideStudentAlerts from '../assets/avatars/guide-student-alerts.webp';
import guideTeacherBulletin from '../assets/avatars/guide-teacher-bulletin.webp';
import guideTeacherPublish from '../assets/avatars/guide-teacher-publish.webp';
import guideTeacherReply from '../assets/avatars/guide-teacher-reply.webp';
import guideTeacherOfficeHours from '../assets/avatars/guide-teacher-office-hours.webp';

type OnboardingRole = 'student' | 'teacher';

interface OnboardingStep {
  emote: string;
  title: string;
  description: string;
  tip: string;
  renderPreview: () => React.ReactNode;
}

const NARROW_MODAL_QUERY = '(max-width: 560px)';

function useIsNarrowModal(): boolean {
  const [isNarrow, setIsNarrow] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(NARROW_MODAL_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia(NARROW_MODAL_QUERY);
    setIsNarrow(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setIsNarrow(event.matches);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return isNarrow;
}

const NU_SHIELD_URL = 'https://upload.wikimedia.org/wikipedia/commons/9/90/NU_shield.svg';
const ONBOARDING_STORAGE_PREFIX = 'ccit_onboarding_completed_';

export const OPEN_ONBOARDING_EVENT = 'ccit:open-onboarding';

export function dispatchOpenOnboarding(role?: OnboardingRole): void {
  window.dispatchEvent(
    new CustomEvent<{ role?: OnboardingRole }>(OPEN_ONBOARDING_EVENT, {
      detail: role ? { role } : undefined,
    })
  );
}

const ONBOARDING_STEPS: Record<OnboardingRole, OnboardingStep[]> = {
  student: [
    {
      emote: guideStudentBrowse,
      title: 'Browse the Campus Wall and Filter Topics',
      description:
        'Switch between Latest, Announcements, and Top tabs, filter by College Activities, General, or Extracurricular, and search posts or members from the top bar.',
      tip: 'Pinned faculty announcements always stay at the top of Latest so exam rooms and deadlines never get buried.',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__row ob-mock__row--between">
            <div className="ob-mock__row ob-mock__row--tight">
              <span className="ob-mock__pill ob-mock__pill--active">Latest</span>
              <span className="ob-mock__pill">Announcements</span>
              <span className="ob-mock__pill">Top</span>
            </div>
            <span className="ob-mock__pill">Search wall...</span>
          </div>
          <div className="ob-mock__row ob-mock__row--tight">
            <span className="ob-mock__pill">
              <span className="cat-dot cat-dot--college" />
              College Activities
            </span>
            <span className="ob-mock__pill">
              <span className="cat-dot cat-dot--general" />
              General
            </span>
            <span className="ob-mock__pill">
              <span className="cat-dot cat-dot--extra" />
              Extracurricular
            </span>
          </div>
          <div className="ob-mock__field">
            Showing pinned faculty notices first, then newest campus posts
          </div>
        </div>
      ),
    },
    {
      emote: guideStudentCompose,
      title: 'Post Publicly, Style Posters, or Ask Anonymously',
      description:
        'Click + New Post to share study groups, lab screenshots, or PDF reviewers. Toggle Anonymous whenever you want to ask a question without showing your name.',
      tip: 'Short text-only posts can use framed poster themes so reminders stand out on the board.',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__row ob-mock__row--between">
            <span className="ob-mock__pill ob-mock__pill--active">Student (Public)</span>
            <span className="ob-mock__pill ob-mock__pill--gold">Anonymous Student</span>
          </div>
          <div className="ob-mock__poster">
            <strong>3rd Floor Library Extended Hours</strong>
            <span>Open until 8:00 PM Mon-Fri for finals review. Bring your NU ID.</span>
          </div>
          <div className="ob-mock__row ob-mock__row--between ob-mock__meta">
            <span>Attach photos or PDFs</span>
            <span>Poster theme ready</span>
          </div>
        </div>
      ),
    },
    {
      emote: guideStudentReact,
      title: 'React, Comment and Share Direct Links',
      description:
        'Join conversations with quick emoji reactions, likes, and inline comment threads. Use Share on any post to copy a direct link for your blockmates.',
      tip: 'Clicking a shared post link or notification scrolls straight to that card and highlights it in gold.',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__row">
            <span className="ob-mock__pill ob-mock__pill--gold">🔥 9</span>
            <span className="ob-mock__pill">👏 6</span>
            <span className="ob-mock__pill">💡 5</span>
            <span className="ob-mock__pill ob-mock__push">19 Likes</span>
          </div>
          <div className="ob-mock__field">
            <strong>Dr. Maria Santos</strong>{' '}
            <span className="role-pill role-pill--teacher ob-mock__role-pill">Teacher</span>
            <div>Yes, cross-program BSCS + BSIT teams are encouraged!</div>
          </div>
          <div className="ob-mock__row ob-mock__row--between ob-mock__meta">
            <span>2 replies in thread</span>
            <span className="ob-mock__link">Share link</span>
          </div>
        </div>
      ),
    },
    {
      emote: guideStudentAlerts,
      title: 'Stay Updated and Personalize Your Board',
      description:
        'Check the notification bell for replies and reactions, switch between Light (Cork board) and Dark (Charcoal) themes, and add your program and bio on Profile.',
      tip: 'You can open the full User Guide or replay this tour anytime from the sidebar or Account Menu.',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__row ob-mock__row--between">
            <span className="ob-mock__pill ob-mock__pill--gold">2 unread alerts</span>
            <div className="ob-mock__row ob-mock__row--tight">
              <span className="ob-mock__pill">Light (Cork)</span>
              <span className="ob-mock__pill ob-mock__pill--active">Dark (Charcoal)</span>
            </div>
          </div>
          <div className="ob-mock__profile-row">
            <span className="shell-avatar shell-avatar--sm shell-avatar--gold">JD</span>
            <div className="ob-mock__profile-meta">
              <strong>Juan Dela Cruz</strong>{' '}
              <span className="role-pill role-pill--student ob-mock__role-pill">Student</span>
              <div className="ob-mock__meta">BSCS-3A · Full-stack &amp; hackathons</div>
            </div>
          </div>
        </div>
      ),
    },
  ],
  teacher: [
    {
      emote: guideTeacherBulletin,
      title: 'Your Faculty Bulletin Board and Feed Tabs',
      description:
        'See pinned announcements at the top of Latest, review all faculty updates under the Announcements tab, or search student discussions and members instantly.',
      tip: 'Use the Community directory on the right rail to check student and co-faculty profiles at a glance.',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__banner">
            <span>Pinned Faculty Announcement</span>
            <span>College Activities</span>
          </div>
          <div className="ob-mock__row">
            <span className="shell-avatar shell-avatar--sm">MS</span>
            <strong>Dr. Maria Santos</strong>
            <span className="role-pill role-pill--teacher ob-mock__role-pill">Teacher</span>
          </div>
          <div className="ob-mock__snippet">
            CCIT Hackathon 2026: Team Registration &amp; Mechanics PDF attached below.
          </div>
        </div>
      ),
    },
    {
      emote: guideTeacherPublish,
      title: 'Publish Pinned Announcements and Handouts',
      description:
        'Use the Announcement toggle in the composer to pin official notices to the top of the wall. Attach PDF mechanics, lab schedules, or room assignments directly.',
      tip: 'Teacher accounts always display your verified Teacher badge (anonymous posting is disabled for faculty).',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__row ob-mock__row--between">
            <span className="ob-mock__pill">Standard Post</span>
            <span className="ob-mock__pill ob-mock__pill--active">Pinned Announcement</span>
          </div>
          <div className="ob-mock__field">
            <strong>Title:</strong> Lab Exam Room Reassignment (CompLab 3)
          </div>
          <div className="ob-mock__row ob-mock__row--between">
            <span className="ob-mock__pill ob-mock__pill--gold">Lab-Exam-Seating-Plan.pdf</span>
            <span className="role-pill role-pill--teacher ob-mock__role-pill">Verified Teacher</span>
          </div>
        </div>
      ),
    },
    {
      emote: guideTeacherReply,
      title: 'Respond to Student Threads and Questions',
      description:
        'Answer public or anonymous student questions inline, acknowledge helpful peer answers with 👏 or 💡 reactions, and copy direct links to share in class chats.',
      tip: 'Students can post candid course questions anonymously so more voices feel comfortable asking for help.',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__row">
            <span className="shell-avatar shell-avatar--sm ob-mock__avatar-anon">?</span>
            <strong>Anonymous Student</strong>
            <span className="ob-mock__meta ob-mock__push">General</span>
          </div>
          <div className="ob-mock__field ob-mock__field--accent">
            <strong>Your reply:</strong> Consultation hours are Tue/Thu 1-3 PM at Room 405. Bring
            your project repo!
          </div>
          <div className="ob-mock__row ob-mock__row--tight">
            <span className="ob-mock__pill ob-mock__pill--gold">👏 4</span>
            <span className="ob-mock__pill">💡 3</span>
            <span className="ob-mock__link ob-mock__push">Share link</span>
          </div>
        </div>
      ),
    },
    {
      emote: guideTeacherOfficeHours,
      title: 'Keep Office Hours and Alerts Up to Date',
      description:
        'Add your consultation schedule and room number in Edit Profile, track student replies from Notifications, and choose Light (Cork) or Dark (Charcoal) mode.',
      tip: 'Need a detailed walkthrough later? Open User Guide in the left sidebar or replay this tour from your Account Menu.',
      renderPreview: () => (
        <div className="ob-mock">
          <div className="ob-mock__profile-row">
            <span className="shell-avatar shell-avatar--sm">MS</span>
            <div className="ob-mock__profile-meta">
              <strong>Dr. Maria Santos</strong>{' '}
              <span className="role-pill role-pill--teacher ob-mock__role-pill">Teacher</span>
              <div className="ob-mock__meta">Room 405 · Office hours Tue/Thu 1:00 PM</div>
            </div>
          </div>
          <div className="ob-mock__row ob-mock__row--between">
            <span className="ob-mock__pill ob-mock__pill--gold">2 student replies</span>
            <span className="ob-mock__pill ob-mock__pill--active">User Guide always ready</span>
          </div>
        </div>
      ),
    },
  ],
};

function getOnboardingStorageKey(userId: string): string {
  return `${ONBOARDING_STORAGE_PREFIX}${userId}`;
}

function hasCompletedOnboardingLocally(userId: string): boolean {
  if (!userId) return true;
  try {
    return localStorage.getItem(getOnboardingStorageKey(userId)) === 'true';
  } catch {
    return false;
  }
}

function markOnboardingCompletedLocally(userId: string): void {
  if (!userId) return;
  try {
    localStorage.setItem(getOnboardingStorageKey(userId), 'true');
  } catch {
    // Ignore storage access errors
  }
}

interface OnboardingModalProps {
  autoOpenOnFirstSignIn?: boolean;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ autoOpenOnFirstSignIn = true }) => {
  const { user, updateUserData } = useSession();
  const navigate = useNavigate();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const autoOpenedUserIdRef = useRef<string | null>(null);
  const isCompletingRef = useRef(false);

  const titleId = useId();

  const defaultRole: OnboardingRole = user?.role === 'student' ? 'student' : 'teacher';
  const [selectedRole, setSelectedRole] = useState<OnboardingRole>(defaultRole);
  const [stepIndex, setStepIndex] = useState(0);
  const [isFirstSignInPrompt, setIsFirstSignInPrompt] = useState(false);
  const isNarrowModal = useIsNarrowModal();

  const userId = user?._id || user?.id || '';
  const steps = ONBOARDING_STEPS[selectedRole];
  const currentStep = steps[stepIndex] || steps[0];
  const isLastStep = stepIndex === steps.length - 1;

  // Keep native autofocus attribute on the primary Next/Enter button (React 18 strips JSX autoFocus)
  useEffect(() => {
    nextBtnRef.current?.setAttribute('autofocus', '');
  }, []);

  const persistOnboardingCompletion = useCallback(() => {
    if (!user || !userId) return;
    markOnboardingCompletedLocally(userId);
    if (user.onboardingCompleted || isCompletingRef.current) return;

    isCompletingRef.current = true;
    updateUserData({ ...user, onboardingCompleted: true });

    authService
      .completeOnboarding()
      .catch(() => {
        // Local storage already recorded completion; backend sync is best-effort
      })
      .finally(() => {
        isCompletingRef.current = false;
      });
  }, [updateUserData, user, userId]);

  const openModal = useCallback(
    (roleOverride?: OnboardingRole, firstSignIn: boolean = false) => {
      setSelectedRole(roleOverride || defaultRole);
      setStepIndex(0);
      setIsFirstSignInPrompt(firstSignIn);

      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    },
    [defaultRole]
  );

  // Auto-open once per user on first sign-in when onboardingCompleted is not yet true
  useEffect(() => {
    if (!autoOpenOnFirstSignIn || !user || !userId) return;
    if (user.onboardingCompleted === true || hasCompletedOnboardingLocally(userId)) return;
    if (autoOpenedUserIdRef.current === userId) return;

    autoOpenedUserIdRef.current = userId;
    openModal(user.role === 'student' ? 'student' : 'teacher', true);
  }, [autoOpenOnFirstSignIn, openModal, user, userId]);

  // Listen for manual replay requests from Account Menu, Sidebar, or User Guide
  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const custom = event as CustomEvent<{ role?: OnboardingRole }>;
      openModal(custom.detail?.role, false);
    };
    window.addEventListener(OPEN_ONBOARDING_EVENT, handleOpenEvent);
    return () => window.removeEventListener(OPEN_ONBOARDING_EVENT, handleOpenEvent);
  }, [openModal]);

  // Native <dialog> close handler (resets returnValue & persists completion) + closedby="any" fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      persistOnboardingCompletion();
    };

    dialog.addEventListener('close', handleClose);

    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const handlePointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const handlePointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close('backdrop');
        }
        pressedOutside = false;
      };

      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);

      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [persistOnboardingCompletion]);

  const closeModal = (reason: string = '') => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close(reason);
    } else {
      persistOnboardingCompletion();
    }
  };

  const handleRoleSwitch = (nextRole: OnboardingRole) => {
    setSelectedRole(nextRole);
    setStepIndex(0);
  };

  const handleBackOrSkip = () => {
    if (stepIndex === 0) {
      closeModal('skip');
    } else {
      setStepIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const handleNextOrFinish = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      closeModal('done');
    }
  };

  const handleOpenFullGuide = () => {
    const targetRole = selectedRole;
    closeModal('guide');
    navigate(`/guide?role=${targetRole}`);
  };

  return (
    <dialog
      ref={dialogRef}
      className="onboarding-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="ob-head">
        <div className="ob-brand">
          <img src={NU_SHIELD_URL} alt="National University Shield" />
          <div>
            <span className="ob-brand__eyebrow">
              {isFirstSignInPrompt ? 'First sign-in · Welcome' : 'Welcome tour · Quick guide'}
            </span>
            <span className="ob-brand__sub">{user?.name || 'CCIT Member'}</span>
          </div>
        </div>

        <div className="ob-head__right">
          <div className="ob-role-switch" role="group" aria-label="Choose onboarding role guide">
            <button
              type="button"
              aria-pressed={selectedRole === 'student'}
              onClick={() => handleRoleSwitch('student')}
            >
              Student
            </button>
            <button
              type="button"
              aria-pressed={selectedRole === 'teacher'}
              onClick={() => handleRoleSwitch('teacher')}
            >
              Teacher
            </button>
          </div>
          <button
            type="button"
            className="btn btn--ghost shell-btn-icon ob-close-btn"
            onClick={() => closeModal('close')}
            aria-label="Close welcome tour"
          >
            <CloseIcon size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="ob-progress-bar" role="tablist" aria-label="Onboarding steps">
        {steps.map((step, idx) => (
          <button
            key={step.title}
            type="button"
            role="tab"
            aria-selected={idx === stepIndex}
            aria-label={`Step ${idx + 1} of ${steps.length}: ${step.title}`}
            className={`ob-step-pip ${
              idx === stepIndex ? 'active' : idx < stepIndex ? 'done' : ''
            }`}
            onClick={() => setStepIndex(idx)}
          />
        ))}
      </div>

      <div className="ob-body">
        <div className="ob-stage" aria-hidden="true">
          {!isNarrowModal && (
            <img
              src={currentStep.emote}
              alt=""
              aria-hidden="true"
              width={288}
              height={288}
              decoding="async"
              draggable={false}
              className="ob-stage__emote"
            />
          )}
          {currentStep.renderPreview()}
        </div>

        <div className="ob-copy">
          <div className="ob-copy__head">
            <div className="ob-copy__heading-wrap">
              <div className="ob-copy__meta">
                <span>
                  Step {stepIndex + 1} of {steps.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedRole === 'teacher' ? 'Teacher Guide' : 'Student Guide'}</span>
              </div>
              <h1 id={titleId}>{currentStep.title}</h1>
            </div>
            {isNarrowModal && (
              <img
                src={currentStep.emote}
                alt=""
                aria-hidden="true"
                width={288}
                height={288}
                decoding="async"
                draggable={false}
                className="ob-copy__emote"
              />
            )}
          </div>
          <p>{currentStep.description}</p>
        </div>

        <div className="ob-tip">
          <strong>Tip:</strong>
          <span>{currentStep.tip}</span>
        </div>
      </div>

      <div className="ob-foot">
        <button type="button" className="ob-link-btn" onClick={handleOpenFullGuide}>
          Open full guide
        </button>
        <div className="ob-foot__right">
          <button type="button" className="btn btn--ghost shell-btn-sm" onClick={handleBackOrSkip}>
            {stepIndex === 0 ? 'Skip' : 'Back'}
          </button>
          <button
            ref={nextBtnRef}
            type="button"
            className="btn btn--gold shell-btn-sm"
            onClick={handleNextOrFinish}
          >
            {isLastStep ? 'Enter CCIT Wall' : 'Next →'}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default OnboardingModal;
