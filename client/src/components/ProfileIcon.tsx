export default function ProfileIcon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`profile-icon profile-icon--${name}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === 'linkedin' && (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" opacity=".3" />
          <path d="M7 10v8M7 6.8v.2M11 18v-8m0 3.5c0-4.5 7-4.5 7 0V18" />
        </>
      )}
      {name === 'github' && (
        <>
          <path d="M9 20c-4 1-4-2-6-3m12 5v-3.8a3.3 3.3 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8a5.3 5.3 0 0 0-1.5-3.7 4.8 4.8 0 0 0-.1-3.7S17.5 1 15 2.8a12.9 12.9 0 0 0-6 0C6.5 1 5.3 1.4 5.3 1.4a4.8 4.8 0 0 0-.1 3.7A5.3 5.3 0 0 0 3.7 9c0 5.3 3.2 6.5 6.2 6.8A3.3 3.3 0 0 0 9 18.3V22" />
        </>
      )}
      {name === 'leetcode' && (
        <>
          <path d="m15 3-8.7 8.5a3.4 3.4 0 0 0 0 4.8l3.2 3.2a3.4 3.4 0 0 0 4.8 0l3.4-3.3" />
          <path d="m11 7 4-3M9 13h12" />
        </>
      )}
    </svg>
  );
}
