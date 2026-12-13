import React from 'react';

export function CppLogo({ className = 'skill-svg' }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <path
        fill="#00599C"
        d="M117.5 33.5l.3-.2c-.6-1.1-1.5-2.1-2.4-2.6L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4.9 3.4l-.2.1c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.8-.2-1.7-.4-2.6z"
      />
      <path
        fill="#004482"
        d="M116.5 94.3c.6-1 .9-2.1.9-3V35.6c0-.8-.2-1.7-.5-2.5L64 64l52.5 30.3z"
      />
      <path
        fill="#659AD2"
        d="M117.5 33.5c-.6-1.1-1.5-2.1-2.4-2.6L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4.9 3.4L64 64l53.5-30.5z"
        opacity="0.25"
      />
      <path
        fill="#FFFFFF"
        d="M64 100.3c-20 0-36.3-16.3-36.3-36.3S44 27.7 64 27.7c13.3 0 25.5 7.3 31.8 18.9L80 55.7c-3.1-5.8-9.2-9.5-16-9.5-10 0-18.1 8.1-18.1 18.1S54 82.4 64 82.4c6.8 0 12.9-3.7 16-9.5l15.8 9.1C89.5 93 77.3 100.3 64 100.3z"
      />
      <path
        fill="#FFFFFF"
        d="M98.4 60.8h-4.6v-4.6h-3.6v4.6h-4.6v3.6h4.6V69h3.6v-4.6h4.6v-3.6zm15 0h-4.6v-4.6h-3.6v4.6h-4.6v3.6h4.6V69h3.6v-4.6h4.6v-3.6z"
      />
    </svg>
  );
}

export function PythonLogo({ className = 'skill-svg' }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pyBlueGrad" x1="19.1" y1="20.6" x2="90.1" y2="88.8" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#387EB8" />
          <stop offset="1" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="pyYellowGrad" x1="59.2" y1="60.4" x2="112.4" y2="113.5" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE052" />
          <stop offset="1" stopColor="#FFC331" />
        </linearGradient>
      </defs>
      <path
        fill="url(#pyBlueGrad)"
        d="M63.4 12.2c-26 0-24.4 11.3-24.4 11.3l.1 11.7h24.8v3.5H29.3S12.6 36.8 12.6 63.3c0 26.4 14.6 25.5 14.6 25.5h8.7V76.5s-.5-14.6 14.4-14.6h24.5s13.8.2 13.8-13.3V26.2s2.1-14-25.2-14zm-13.7 8.1a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"
      />
      <path
        fill="url(#pyYellowGrad)"
        d="M64.6 115.8c26 0 24.4-11.3 24.4-11.3l-.1-11.7H64.1v-3.5h34.6s16.7 1.9 16.7-24.6c0-26.4-14.6-25.5-14.6-25.5h-8.7v12.3s.5 14.6-14.4 14.6H53.2s-13.8-.2-13.8 13.3v22.4s-2.1 14 25.2 14zm13.7-8.1a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"
      />
    </svg>
  );
}

export function JavaScriptLogo({ className = 'skill-svg' }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <rect width="112" height="112" x="8" y="8" rx="18" fill="#F7DF1E" />
      <path
        fill="#1A1A1A"
        d="M67.2 98.7c2 3.3 4.6 5.7 9.2 5.7 3.9 0 6.4-1.9 6.4-4.6 0-3.2-2.5-4.4-6.8-6.2l-2.3-1c-6.7-2.9-11.2-6.5-11.2-14.1 0-7 5.3-12.3 13.7-12.3 5.9 0 10.2 2.1 13.3 7.5l-7.3 4.7c-1.6-2.9-3.3-4-6-4-2.7 0-4.5 1.7-4.5 4 0 2.8 1.7 3.9 5.8 5.7l2.3 1c7.9 3.4 12.4 6.8 12.4 14.6 0 8.4-6.6 13-15.4 13-8.6 0-14.2-4.1-16.9-9.5l7.3-4.5zm-32.9.8c1.4 2.5 2.7 4.6 5.8 4.6 3 0 4.8-1.2 4.8-5.7V67.3h9.1v31.3c0 9.5-5.6 13.8-13.7 13.8-7.4 0-11.6-3.8-13.8-8.4l7.8-4.5z"
      />
    </svg>
  );
}

export function GitHubLogo({ className = 'social-svg' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function LinkedInLogo({ className = 'social-svg' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function SkillLogo({ type, className = 'skill-svg' }) {
  switch (type) {
    case 'cpp':
      return <CppLogo className={className} />;
    case 'python':
      return <PythonLogo className={className} />;
    case 'javascript':
      return <JavaScriptLogo className={className} />;
    default:
      return null;
  }
}
