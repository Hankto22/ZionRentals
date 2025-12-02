import React from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./layout/Layout";
import { HomePage } from "./pages/HomePage";
import { CarsPage } from "./pages/CarsPage";
import { CarDetailsPage } from "./pages/CarDetailsPage";
import { TechSpecPage } from "./pages/TechSpecPage";
import { DashboardPage } from "./pages/DashboardPage";
import { BookingPage } from "./pages/BookingPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ChauffeurPage } from "./pages/ChauffeurPage";
import { EmailConfirmationPage } from "./pages/EmailConfirmationPage";
import { InvoicePage } from "./pages/InvoicePage";
import { AdminServicePage } from "./pages/AdminServicePage";
import { AdminAnalyticsPage } from "./pages/AdminAnalyticsPage";
import { DriverJobsPage } from "./pages/DriverJobsPage";
import { PaymentCallbackPage } from "./pages/PaymentCallbackPage";

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/reset" element={<ResetPasswordPage />} />
      <Route path="/*" element={
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cars" element={<CarsPage />} />
            <Route path="/cars/:id" element={<CarDetailsPage />} />
            <Route path="/tech-spec/:id" element={<TechSpecPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/chauffeur" element={<ChauffeurPage />} />
            <Route path="/confirmation" element={<EmailConfirmationPage />} />
            <Route path="/invoice" element={<InvoicePage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/service" element={<AdminServicePage />} />
            <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
            <Route path="/driver" element={<DriverJobsPage />} />
            <Route path="/booking/:id" element={<BookingPage />} />
            <Route path="/payment/callback" element={<PaymentCallbackPage />} />
          </Routes>
        </Layout>
      } />
    </Routes>
  );
};

export default App;
