import { Link } from '@tanstack/react-router'

export type NavItem =
  | { type: 'link'; label: string; to: string; hash?: string }
  | { type: 'external'; label: string; href: string }
  | { type: 'button'; label: string; onClick: () => void }

type NavigationLinkProps = {
  item: NavItem
}

export function NavigationLink({ item }: NavigationLinkProps) {
  if (item.type === 'link') {
    return (
      <Link
        to={item.to}
        hash={item.hash}
        className="font-cursive rounded-full px-3 py-1 text-xl transition-all duration-300 ease-out hover:bg-white/40 hover:text-rose-500 hover:shadow-sm hover:backdrop-blur-md"
      >
        {item.label}
      </Link>
    )
  }

  if (item.type === 'external') {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-cursive rounded-full bg-rose-400 px-4 py-2 text-xl text-white transition hover:bg-rose-500"
      >
        {item.label}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={item.onClick}
      className="font-cursive rounded-full bg-rose-400 px-4 py-2 text-xl text-white transition hover:bg-rose-500"
    >
      {item.label}
    </button>
  )
}


