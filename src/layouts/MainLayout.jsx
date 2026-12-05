
import { Outlet } from "react-router";
import Header from "../components/layout/Header/Header";
import Footer from "../components/layout/Footer/Footer";
import WhatsAppButton from "../components/layout/WhatsAppButton/WhatsAppButton";

const MainLayout = () => {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>
      <Footer />

      <WhatsAppButton />

    </>
  );
};

export default MainLayout;