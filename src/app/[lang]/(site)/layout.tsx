import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import ChatHead from "@/components/chat/ChatHead";
import { getDictionary, getLocale } from "@/i18n/server";

// Public marketing pages: shared header and footer.
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <Navbar locale={locale} dict={dict.nav} hours={dict.contact.hours} />
      {children}
      <Footer />
      <ChatHead locale={locale} t={dict.chat} />
    </>
  );
}
