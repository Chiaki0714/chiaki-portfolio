import Footer from '@/components/Footer/Footer';
import RevealLayout from '@/components/RevealLayout/RevealLayout';
import NextCase from './_components/NextCase/NextCase';

export default function WorkDetailPage() {
  return (
    <RevealLayout
      bottom={
        <>
          <NextCase />
          <Footer />
        </>
      }
    >
      <main>
        <h1>実績詳細</h1>
      </main>
    </RevealLayout>
  );
}
