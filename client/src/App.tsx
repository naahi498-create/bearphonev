import { useState, useCallback, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Store from "@/pages/store";
import Accessories from "@/pages/accessories";
import Services from "@/pages/services";
import Sell from "@/pages/sell";
import Offers from "@/pages/offers";
import Profile from "@/pages/profile";
import ServiceTracking from "@/pages/service-tracking";
import AdminPage from "@/pages/admin-dashboard";
import Privacy from "@/pages/privacy";
import Warranty from "@/pages/warranty";
import Terms from "@/pages/terms";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";
import BottomNav from "@/components/bottom-nav";
import SplashScreen from "@/components/splash-screen";
import WelcomeScreen from "@/components/auth/WelcomeScreen";
import { LanguageProvider } from "@/lib/language-provider";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import MaintenanceGuard from "@/components/MaintenanceGuard";
import { useFeatureFlags } from "@/lib/useFeatureFlags";

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <BottomNav />
    </div>
  );
}

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
      >
        <Switch location={location}>
          <Route path="/">
            <PublicLayout><Home /></PublicLayout>
          </Route>
          <Route path="/store">
            <PublicLayout><MaintenanceGuard featureKey="storeActive"><Store /></MaintenanceGuard></PublicLayout>
          </Route>
          <Route path="/accessories">
            <PublicLayout><MaintenanceGuard featureKey="storeActive"><Accessories /></MaintenanceGuard></PublicLayout>
          </Route>
          <Route path="/services">
            <PublicLayout><MaintenanceGuard featureKey="maintenanceActive"><Services /></MaintenanceGuard></PublicLayout>
          </Route>
          <Route path="/sell">
            <PublicLayout><Sell /></PublicLayout>
          </Route>
          <Route path="/offers">
            <PublicLayout><MaintenanceGuard featureKey="offersActive"><Offers /></MaintenanceGuard></PublicLayout>
          </Route>
          <Route path="/profile">
            <PublicLayout><Profile /></PublicLayout>
          </Route>
          <Route path="/service-tracking/:serviceId">
            <PublicLayout><MaintenanceGuard featureKey="maintenanceActive"><ServiceTracking /></MaintenanceGuard></PublicLayout>
          </Route>
          <Route path="/service-tracking">
            <PublicLayout><MaintenanceGuard featureKey="maintenanceActive"><ServiceTracking /></MaintenanceGuard></PublicLayout>
          </Route>
          <Route path="/privacy">
            <PublicLayout><Privacy /></PublicLayout>
          </Route>
          <Route path="/warranty">
            <PublicLayout><Warranty /></PublicLayout>
          </Route>
          <Route path="/terms">
            <PublicLayout><Terms /></PublicLayout>
          </Route>
          <Route path="/admin/access" component={AdminPage} />
          <Route path="/admin" component={AdminPage} />
          <Route>
            <PublicLayout><NotFound /></PublicLayout>
          </Route>
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  const { user, isGuest, isLoading } = useAuth();
  const { subscribe: subscribeFlags } = useFeatureFlags();
  const [showSplash, setShowSplash] = useState(true);
  const [location] = useLocation();
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  const isAdminRoute = location.startsWith("/admin");

  useEffect(() => {
    subscribeFlags();
  }, [subscribeFlags]);

  if (!isAdminRoute && showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (!isAdminRoute && isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="luxury-spinner" />
      </div>
    );
  }

  const needsWelcome = !isAdminRoute && !user && !isGuest;

  return (
    <>
      <Toaster />
      {needsWelcome ? <WelcomeScreen /> : <AnimatedRoutes />}
    </>
  );
}

function App() {
  useEffect(() => {
    const initStatusBar = async () => {
      try {
        const { StatusBar, Style } = await import("@capacitor/status-bar");
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: "#000000" });
      } catch {}
    };
    initStatusBar();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
