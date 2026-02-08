import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';

// Lazy loading all pages
const SplashScreen = lazy(() => import('./pages/SplashScreen'));
const Onboarding1 = lazy(() => import('./pages/Onboarding1'));
const Onboarding2 = lazy(() => import('./pages/Onboarding2'));
const Onboarding3 = lazy(() => import('./pages/Onboarding3'));
const Login = lazy(() => import('./pages/Login'));
const LoginDependent = lazy(() => import('./pages/LoginDependent'));
const SignUp = lazy(() => import('./pages/SignUp'));
const SignUpSuccess = lazy(() => import('./pages/SignUpSuccess'));
const VerifyPhone = lazy(() => import('./pages/VerifyPhone'));
const RecoverPassword = lazy(() => import('./pages/RecoverPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const TermsOfUse = lazy(() => import('./pages/TermsOfUse'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const FacialValidation = lazy(() => import('./pages/FacialValidation'));
const Home = lazy(() => import('./pages/Home'));
const Profile = lazy(() => import('./pages/Profile'));
const PersonalData = lazy(() => import('./pages/PersonalData'));
const Settings = lazy(() => import('./pages/Settings'));
const LanguageRegion = lazy(() => import('./pages/LanguageRegion'));
const NotificationSettings = lazy(() => import('./pages/NotificationSettings'));
const AccountSecurity = lazy(() => import('./pages/AccountSecurity'));
const PrivacyData = lazy(() => import('./pages/PrivacyData'));
const MySubscription = lazy(() => import('./pages/MySubscription'));
const ComparePlans = lazy(() => import('./pages/ComparePlans'));
const SelectPlan = lazy(() => import('./pages/SelectPlan'));
const PauseSubscription = lazy(() => import('./pages/PauseSubscription'));
const ReactivateSubscription = lazy(() => import('./pages/ReactivateSubscription'));
const ExitSurvey = lazy(() => import('./pages/ExitSurvey'));
const Retention = lazy(() => import('./pages/Retention'));
const ManageDependents = lazy(() => import('./pages/ManageDependents'));
const EditDependent = lazy(() => import('./pages/EditDependent'));
const AddDependent = lazy(() => import('./pages/AddDependent'));
const CreateDependentAccess = lazy(() => import('./pages/CreateDependentAccess'));
const MyAchievements = lazy(() => import('./pages/MyAchievements'));
const ReferEarn = lazy(() => import('./pages/ReferEarn'));
const BenefitsList = lazy(() => import('./pages/BenefitsList'));
const BenefitDetails = lazy(() => import('./pages/BenefitDetails'));
const CouponDetails = lazy(() => import('./pages/CouponDetails'));
const OnlineCoupons = lazy(() => import('./pages/OnlineCoupons'));
const MyFavorites = lazy(() => import('./pages/MyFavorites'));
const Search = lazy(() => import('./pages/Search'));
const PartnersMap = lazy(() => import('./pages/PartnersMap'));
const AdvancedFilters = lazy(() => import('./pages/AdvancedFilters'));
const DigitalCardFront = lazy(() => import('./pages/DigitalCardFront'));
const DigitalCardBack = lazy(() => import('./pages/DigitalCardBack'));
const DependentSelector = lazy(() => import('./pages/DependentSelector'));
const AddToWallet = lazy(() => import('./pages/AddToWallet'));
const CardPdfPreview = lazy(() => import('./pages/CardPdfPreview'));
const SelectSpecialty = lazy(() => import('./pages/SelectSpecialty'));
const SelectPatient = lazy(() => import('./pages/SelectPatient'));
const DateTime = lazy(() => import('./pages/DateTime'));
const ReviewAppointment = lazy(() => import('./pages/ReviewAppointment'));
const AppointmentSuccess = lazy(() => import('./pages/AppointmentSuccess'));
const MyAppointments = lazy(() => import('./pages/MyAppointments'));
const AppointmentDetails = lazy(() => import('./pages/AppointmentDetails'));
const RescheduleAppointment = lazy(() => import('./pages/RescheduleAppointment'));
const CancelAppointment = lazy(() => import('./pages/CancelAppointment'));
const GiveRating = lazy(() => import('./pages/GiveRating'));
const BenefitRatings = lazy(() => import('./pages/BenefitRatings'));
const PaymentMethod = lazy(() => import('./pages/PaymentMethod'));
const CreditCardPayment = lazy(() => import('./pages/CreditCardPayment'));
const PixPayment = lazy(() => import('./pages/PixPayment'));
const BoletoPayment = lazy(() => import('./pages/BoletoPayment'));
const SavedCards = lazy(() => import('./pages/SavedCards'));
const ProcessingPayment = lazy(() => import('./pages/ProcessingPayment'));
const PaymentApproved = lazy(() => import('./pages/PaymentApproved'));
const PaymentDeclined = lazy(() => import('./pages/PaymentDeclined'));
const MyEconomy = lazy(() => import('./pages/MyEconomy'));
const WalletOverview = lazy(() => import('./pages/WalletOverview'));
const EconomyReport = lazy(() => import('./pages/EconomyReport'));
const EconomyHistory = lazy(() => import('./pages/EconomyHistory'));
const DetailedEconomyPharmacy = lazy(() => import('./pages/DetailedEconomyPharmacy'));
const TransactionDetails = lazy(() => import('./pages/TransactionDetails'));
const HelpCenter = lazy(() => import('./pages/HelpCenter'));
const MyTickets = lazy(() => import('./pages/MyTickets'));
const NewTicket = lazy(() => import('./pages/NewTicket'));
const TicketChat = lazy(() => import('./pages/TicketChat'));
const CirculoGuarantee = lazy(() => import('./pages/CirculoGuarantee'));
const NotFound = lazy(() => import('./pages/NotFound'));
const RequestReimbursement = lazy(() => import('./pages/RequestReimbursement'));
const RequestStatus = lazy(() => import('./pages/RequestStatus'));
const ReimbursementHistory = lazy(() => import('./pages/ReimbursementHistory'));
const MyLimits = lazy(() => import('./pages/MyLimits'));
const CancelSubscription = lazy(() => import('./pages/CancelSubscription'));
const FinalConfirmation = lazy(() => import('./pages/FinalConfirmation'));
const LimitUsageDetails = lazy(() => import('./pages/LimitUsageDetails'));
const SubscriptionPaused = lazy(() => import('./pages/SubscriptionPaused'));
const Notifications = lazy(() => import('./pages/Notifications'));
const ServiceMarketplace = lazy(() => import('./pages/ServiceMarketplace'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const OrderGas = lazy(() => import('./pages/OrderGas'));
const OrderTracking = lazy(() => import('./pages/OrderTracking'));
const LegalPartners = lazy(() => import('./pages/LegalPartners'));
const LegalPartnerDetails = lazy(() => import('./pages/LegalPartnerDetails'));
const ScheduleLegal = lazy(() => import('./pages/ScheduleLegal'));
const LegalSuccess = lazy(() => import('./pages/LegalSuccess'));
const AnnualReport = lazy(() => import('./pages/AnnualReport'));
const ShareReport = lazy(() => import('./pages/ShareReport'));
const UpgradeSuggestion = lazy(() => import('./pages/UpgradeSuggestion'));
const AnnualCheckup = lazy(() => import('./pages/AnnualCheckup'));
const ScheduleExams = lazy(() => import('./pages/ScheduleExams'));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-blue"></div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/onboarding" element={<Onboarding1 />} />
            <Route path="/onboarding/2" element={<Onboarding2 />} />
            <Route path="/onboarding/3" element={<Onboarding3 />} />
            <Route path="/login" element={<Login />} />
            <Route path="/login-dependent" element={<LoginDependent />} />
            <Route path="/signup" element={<SignUp />} />
        <Route path="/signup-success" element={<SignUpSuccess />} />
            <Route path="/verify-phone" element={<VerifyPhone />} />
            <Route path="/recover-password" element={<RecoverPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/facial-validation" element={<FacialValidation />} />
            <Route path="/home" element={<Home />} />

            <Route path="/profile" element={<Profile />} />
            <Route path="/personal-data" element={<PersonalData />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/language-region" element={<LanguageRegion />} />
            <Route path="/notifications-settings" element={<NotificationSettings />} />
            <Route path="/security" element={<AccountSecurity />} />
            <Route path="/privacy" element={<PrivacyData />} />
            <Route path="/terms" element={<TermsOfUse />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />

            <Route path="/subscription" element={<MySubscription />} />
            <Route path="/compare-plans" element={<ComparePlans />} />
            <Route path="/select-plan" element={<SelectPlan />} />
            <Route path="/pause-subscription" element={<PauseSubscription />} />
            <Route path="/reactivate-subscription" element={<ReactivateSubscription />} />
            <Route path="/exit-survey" element={<ExitSurvey />} />
            <Route path="/retention" element={<Retention />} />
            <Route path="/subscription-paused" element={<SubscriptionPaused />} />
            <Route path="/cancel-subscription" element={<CancelSubscription />} />
            <Route path="/final-confirmation" element={<FinalConfirmation />} />

            <Route path="/dependents" element={<ManageDependents />} />
            <Route path="/edit-dependent/:id" element={<EditDependent />} />
            <Route path="/add-dependent" element={<AddDependent />} />
            <Route path="/create-dependent-access" element={<CreateDependentAccess />} />

            <Route path="/achievements" element={<MyAchievements />} />
            <Route path="/referral" element={<ReferEarn />} />

            <Route path="/benefits" element={<BenefitsList />} />
            <Route path="/benefit-details/:id" element={<BenefitDetails />} />
            <Route path="/coupon-details" element={<CouponDetails />} />
            <Route path="/online-coupons" element={<OnlineCoupons />} />
            <Route path="/favorites" element={<MyFavorites />} />
            <Route path="/search" element={<Search />} />
            <Route path="/partners-map" element={<PartnersMap />} />
            <Route path="/advanced-filters" element={<AdvancedFilters />} />

            <Route path="/card" element={<DigitalCardFront />} />
            <Route path="/card-back" element={<DigitalCardBack />} />
            <Route path="/dependent-selector" element={<DependentSelector />} />
            <Route path="/add-to-wallet" element={<AddToWallet />} />
            <Route path="/card-pdf" element={<CardPdfPreview />} />

            <Route path="/telemedicine" element={<SelectSpecialty />} />
            <Route path="/select-patient" element={<SelectPatient />} />
            <Route path="/date-time" element={<DateTime />} />
            <Route path="/review-appointment" element={<ReviewAppointment />} />
            <Route path="/appointment-success" element={<AppointmentSuccess />} />
            <Route path="/my-appointments" element={<MyAppointments />} />
            <Route path="/appointment-details/:id" element={<AppointmentDetails />} />
            <Route path="/reschedule-appointment/:id" element={<RescheduleAppointment />} />
            <Route path="/cancel-appointment" element={<CancelAppointment />} />
            <Route path="/give-rating" element={<GiveRating />} />
            <Route path="/benefit-ratings/:id" element={<BenefitRatings />} />

            <Route path="/payment-method" element={<PaymentMethod />} />
            <Route path="/credit-card-payment" element={<CreditCardPayment />} />
            <Route path="/pix-payment" element={<PixPayment />} />
            <Route path="/boleto-payment" element={<BoletoPayment />} />
            <Route path="/saved-cards" element={<SavedCards />} />
            <Route path="/processing-payment" element={<ProcessingPayment />} />
            <Route path="/payment-approved" element={<PaymentApproved />} />
            <Route path="/payment-declined" element={<PaymentDeclined />} />

            <Route path="/economy" element={<MyEconomy />} />
            <Route path="/wallet" element={<WalletOverview />} />
            <Route path="/economy-report" element={<EconomyReport />} />
            <Route path="/economy-history" element={<EconomyHistory />} />
            <Route path="/detailed-economy-pharmacy" element={<DetailedEconomyPharmacy />} />
            <Route path="/transaction-details/:id" element={<TransactionDetails />} />

            <Route path="/help" element={<HelpCenter />} />
            <Route path="/my-tickets" element={<MyTickets />} />
            <Route path="/new-ticket" element={<NewTicket />} />
            <Route path="/ticket-chat/:id" element={<TicketChat />} />

            <Route path="/guarantee" element={<CirculoGuarantee />} />
            <Route path="/request-reimbursement" element={<RequestReimbursement />} />
            <Route path="/request-status" element={<RequestStatus />} />
            <Route path="/reimbursement-history" element={<ReimbursementHistory />} />

            <Route path="/limits" element={<MyLimits />} />
            <Route path="/limit-usage-details/:id" element={<LimitUsageDetails />} />

            <Route path="/notifications" element={<Notifications />} />

            <Route path="/services" element={<ServiceMarketplace />} />
            <Route path="/service-details/:id" element={<ServiceDetails />} />
            <Route path="/order-gas" element={<OrderGas />} />
            <Route path="/order-tracking/:id" element={<OrderTracking />} />

            <Route path="/legal-partners" element={<LegalPartners />} />
            <Route path="/legal-partner/:id" element={<LegalPartnerDetails />} />
            <Route path="/schedule-legal" element={<ScheduleLegal />} />
            <Route path="/legal-success" element={<LegalSuccess />} />

            <Route path="/annual-report" element={<AnnualReport />} />
            <Route path="/share-report" element={<ShareReport />} />

            <Route path="/upgrade-suggestion" element={<UpgradeSuggestion />} />
            <Route path="/annual-checkup" element={<AnnualCheckup />} />
            <Route path="/schedule-exams" element={<ScheduleExams />} />
        <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}

export default App;
