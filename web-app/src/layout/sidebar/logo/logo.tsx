import { Link } from '@tanstack/react-router'

import './logo.sass'

interface LogoProps {
  src: string
  width: number
  height: number
  alt?: string
  to?: '/'
}

export function Logo({
  src,
  width,
  height,
  alt = 'Lumina',
  to = '/'
}: LogoProps) {
  return (
    <Link className="logo" to={to} aria-label="Lumina home">
      <img src={src} width={width} height={height} alt={alt} />
    </Link>
  )
}
