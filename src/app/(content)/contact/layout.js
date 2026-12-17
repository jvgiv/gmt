// The contact page is a client component, which can't export metadata itself,
// so its title lives here.
export const metadata = {
  title: 'Contact',
};

export default function ContactLayout({ children }) {
  return children;
}
