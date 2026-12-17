import SiteFooter from '@/app/components/ui/SiteFooter';

export const metadata = {
  title: 'Cart',
};

export default function CartLayout({ children }) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
