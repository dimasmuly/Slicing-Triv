import type { Link } from '../data/links';

/** Isi <ul> berupa daftar tautan. */
export function LinkList({ links }: { links: Link[] }) {
  return links.map(({ label, href }) => (
    <li key={label}>
      <a href={href}>{label}</a>
    </li>
  ));
}
