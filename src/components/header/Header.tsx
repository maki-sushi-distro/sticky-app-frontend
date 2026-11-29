import { NavigationLink, type NavItem } from './NavigationLink'
import { StickylyLogo } from './StickylyLogo'
import myMelody from '@/assets/characters/my-melody-bow.svg'

const navLinks: NavItem[] = [
  { type: 'link', label: 'Home', to: '/', hash: 'home' },
  { type: 'link', label: 'About', to: '/', hash: 'about' },
  { type: 'link', label: 'Features', to: '/', hash: 'features' },
]

const githubItem: NavItem = {
  type: 'external',
  label: 'View on Github',
  href: 'https://github.com/maki-sushi-distro/sticky-app-frontend',
}

export function Header() {
  return (
    <header className="mx-auto mt-4 grid max-w-4xl grid-cols-3 items-center rounded-full border border-white/50 bg-white/15 px-6 py-2 shadow-lg shadow-black/5 backdrop-blur-md">
      <div className="relative inline-block justify-self-start">
        <img src={myMelody} alt="My Melody" className="w-20" />
        <h1 className="absolute top-1/2 left-1/2 -translate-y-1/4 drop-shadow-sm">
          <StickylyLogo />
        </h1>
      </div>

      <nav className="flex items-center justify-center gap-6">
        {navLinks.map((item) => (
          <NavigationLink key={item.label} item={item}/>
        ))}
      </nav>

      <div className="justify-self-end">
        <NavigationLink item={githubItem} />
      </div>
    </header>
  )
}