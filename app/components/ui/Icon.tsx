import { UiIconName } from '@/app/models/icons'

type IconProps = {
  name: UiIconName
  size?: number
  className?: string
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const paths: Record<UiIconName, React.ReactNode> = {
  github: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M12 0C18.63 0 24 5.51 24 12.3c0 5.44-3.43 10.05-8.2 11.68-.61.12-.82-.26-.82-.59 0-.4.01-1.73.01-3.38 0-1.15-.38-1.9-.81-2.28 2.67-.3 5.48-1.34 5.48-6.07 0-1.34-.47-2.44-1.24-3.3.13-.31.54-1.56-.12-3.26 0 0-1-.33-3.3 1.26a11.2 11.2 0 0 0-6 0C6.7 4.77 5.7 5.1 5.7 5.1c-.65 1.7-.24 2.95-.12 3.26-.77.86-1.24 1.96-1.24 3.3 0 4.71 2.8 5.77 5.47 6.08-.35.31-.66.85-.76 1.65-.69.31-2.43.85-3.5-1.03 0 0-.64-1.18-1.84-1.27 0 0-1.17-.01-.08.75 0 0 .79.38 1.33 1.8 0 0 .7 2.2 4.04 1.45l.02 2.29c0 .32-.22.7-.82.59C3.44 22.35 0 17.74 0 12.3 0 5.51 5.37 0 12 0Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M22.22 0C23.2 0 24 .77 24 1.73v20.54c0 .96-.8 1.73-1.78 1.73H1.77C.8 24 0 23.22 0 22.27V1.73C0 .77.8 0 1.77 0h20.45ZM3.56 20.45h3.56V9H3.56v11.45ZM16.18 8.71c-1.73 0-2.9.95-3.37 1.85h-.05V9H9.35v11.45h3.56v-5.66c0-1.5.28-2.94 2.13-2.94 1.83 0 1.85 1.7 1.85 3.04v5.56h3.56v-6.28c0-3.09-.67-5.46-4.27-5.46ZM5.34 3.3a2.06 2.06 0 1 0 0 4.13 2.06 2.06 0 0 0 0-4.13Z"
    />
  ),
  'arrow-up-right': <path {...stroke} d="M7 17 17 7M8 7h9v9" />,
  'arrow-left': <path {...stroke} d="M19 12H5m6-6-6 6 6 6" />,
  'arrow-right': <path {...stroke} d="M5 12h14m-6-6 6 6-6 6" />,
  'arrow-down': <path {...stroke} d="M12 5v14m-6-6 6 6 6-6" />,
  download: <path {...stroke} d="M12 4v11m-5-5 5 5 5-5M5 20h14" />,
  copy: (
    <g {...stroke}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </g>
  ),
  check: <path {...stroke} d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path {...stroke} d="M6 6l12 12M18 6 6 18" />,
  menu: <path {...stroke} d="M4 7h16M4 12h16M4 17h16" />,
  mail: (
    <g {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </g>
  ),
  code: <path {...stroke} d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />,
  layers: (
    <g {...stroke}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </g>
  ),
  cube: (
    <g {...stroke} data-part="cube">
      <path d="m12 2.5 8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z" />
      <path d="M3.5 7.25 12 12l8.5-4.75M12 12v9.5" />
    </g>
  ),
  gamepad: (
    <g {...stroke} data-part="gamepad">
      <path d="M7 7h10a5 5 0 0 1 4.8 6.4l-1 3.4a2.6 2.6 0 0 1-4.5.9L14.5 16h-5l-1.8 1.7a2.6 2.6 0 0 1-4.5-.9l-1-3.4A5 5 0 0 1 7 7Z" />
      <path d="M8 10.5v3M6.5 12h3" />
      <circle cx="15.5" cy="11" r=".6" fill="currentColor" />
      <circle cx="17.5" cy="13" r=".6" fill="currentColor" />
    </g>
  ),
  music: (
    <g {...stroke}>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
      <path data-part="wave" d="M22.5 6.5c.7.9.7 2.1 0 3" />
    </g>
  ),
  dumbbell: (
    <g {...stroke} data-part="dumbbell">
      <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
    </g>
  ),
  'chef-hat': (
    <g {...stroke} data-part="hat">
      <path d="M7 14.5a4 4 0 0 1-.8-7.9 6 6 0 0 1 11.6 0A4 4 0 0 1 17 14.5V20H7v-5.5Z" />
      <path d="M7 16.5h10" />
    </g>
  ),
  clapperboard: (
    <g {...stroke}>
      <path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9Z" />
      <g data-part="clap">
        <path d="m4 10-.6-3.4a1 1 0 0 1 .8-1.2L18 3a1 1 0 0 1 1.2.8l.5 2.7L4 10Z" />
        <path d="m8.5 4.5 2.2 3.4M13.5 3.7l2.2 3.4" />
      </g>
    </g>
  ),
}

export function Icon({ name, size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      {paths[name]}
    </svg>
  )
}
