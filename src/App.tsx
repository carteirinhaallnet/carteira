import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import SplashScreen from './pages/SplashScreen';
import Onboarding1 from './pages/Onboarding1';
import Onboarding2 from './pages/Onboarding2';
import Onboarding3 from './pages/Onboarding3';
import Login from './pages/Login';
import LoginDependent from './pages/LoginDependent';
import SignUp from './pages/SignUp';
import VerifyPhone from './pages/VerifyPhone';
import RecoverPassword from './pages/RecoverPassword';
import ResetPassword from './pages/ResetPassword';
import FacialValidation from './pages/FacialValidation';
import Home from './pages/Home';
import Profile from './pages/Profile';
import PersonalData from './pages/PersonalData';
import Settings from './pages/Settings';
import LanguageRegion from './pages/LanguageRegion';
import NotificationSettings from './pages/NotificationSettings';
import AccountSecurity from './pages/AccountSecurity';
import PrivacyData from './pages/PrivacyData';
import MySubscription from './pages/MySubscription';
import ComparePlans from './pages/ComparePlans';
import SelectPlan from './pages/SelectPlan';
import PauseSubscription from './pages/PauseSubscription';
import ReactivateSubscription from './pages/ReactivateSubscription';
import ExitSurvey from './pages/ExitSurvey';
import Retention from './pages/Retention';
import ManageDependents from './pages/ManageDependents';
import EditDependent from './pages/EditDependent';
import AddDependent from './pages/AddDependent';
import CreateDependentAccess from './pages/CreateDependentAccess';
import MyAchievements from './pages/MyAchievements';
import ReferEarn from './pages/ReferEarn';
import BenefitsList from './pages/BenefitsList';
import BenefitDetails from './pages/BenefitDetails';
import CouponDetails from './pages/CouponDetails';
import OnlineCoupons from './pages/OnlineCoupons';
import MyFavorites from './pages/MyFavorites';
import Search from './pages/Search';
import PartnersMap from './pages/PartnersMap';
import AdvancedFilters from './pages/AdvancedFilters';
import DigitalCardFront from './pages/DigitalCardFront';
import DigitalCardBack from './pages/DigitalCardBack';
import DependentSelector from './pages/DependentSelector';
import AddToWallet from './pages/AddToWallet';
import CardPdfPreview from './pages/CardPdfPreview';
import SelectSpecialty from './pages/SelectSpecialty';
import SelectPatient from './pages/SelectPatient';
import DateTime from './pages/DateTime';
import ReviewAppointment from './pages/ReviewAppointment';
import AppointmentSuccess from './pages/AppointmentSuccess';
import MyAppointments from './pages/MyAppointments';
import AppointmentDetails from './pages/AppointmentDetails';
import RescheduleAppointment from './pages/RescheduleAppointment';
import CancelAppointment from './pages/CancelAppointment';
import GiveRating from './pages/GiveRating';
import BenefitRatings from './pages/BenefitRatings';
import PaymentMethod from './pages/PaymentMethod';
import CreditCardPayment from './pages/CreditCardPayment';
import PixPayment from './pages/PixPayment';
import BoletoPayment from './pages/BoletoPayment';
import SavedCards from './pages/SavedCards';
import ProcessingPayment from './pages/ProcessingPayment';
import PaymentApproved from './pages/PaymentApproved';
import PaymentDeclined from './pages/PaymentDeclined';
import MyEconomy from './pages/MyEconomy';
import EconomyReport from './pages/EconomyReport';
import EconomyHistory from './pages/EconomyHistory';
import DetailedEconomyPharmacy from './pages/DetailedEconomyPharmacy';
import TransactionDetails from './pages/TransactionDetails';
import HelpCenter from './pages/HelpCenter';
import MyTickets from './pages/MyTickets';
import NewTicket from './pages/NewTicket';
import TicketChat from './pages/TicketChat';
import CirculoGuarantee from './pages/CirculoGuarantee';
import RequestReimbursement from './pages/RequestReimbursement';
import RequestStatus from './pages/RequestStatus';
import ReimbursementHistory from './pages/ReimbursementHistory';
import MyLimits from './pages/MyLimits';
import LimitUsageDetails from './pages/LimitUsageDetails';
import SubscriptionPaused from './pages/SubscriptionPaused';
import Notifications from './pages/Notifications';
import ServiceMarketplace from './pages/ServiceMarketplace';
import ServiceDetails from './pages/ServiceDetails';
import OrderGas from './pages/OrderGas';
import OrderTracking from './pages/OrderTracking';
import LegalPartners from './pages/LegalPartners';
import LegalPartnerDetails from './pages/LegalPartnerDetails';
import ScheduleLegal from './pages/ScheduleLegal';
import LegalSuccess from './pages/LegalSuccess';
import AnnualReport from './pages/AnnualReport';
import ShareReport from './pages/ShareReport';
import UpgradeSuggestion from './pages/UpgradeSuggestion';
import AnnualCheckup from './pages/AnnualCheckup';
import ScheduleExams from './pages/ScheduleExams';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/onboarding" element={<Onboarding1 />} />
          <Route path="/onboarding/2" element={<Onboarding2 />} />
          <Route path="/onboarding/3" element={<Onboarding3 />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login-dependent" element={<LoginDependent />} />
          <Route path="/signup" element={<SignUp />} />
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

          <Route path="/subscription" element={<MySubscription />} />
          <Route path="/compare-plans" element={<ComparePlans />} />
          <Route path="/select-plan" element={<SelectPlan />} />
          <Route path="/pause-subscription" element={<PauseSubscription />} />
          <Route path="/reactivate-subscription" element={<ReactivateSubscription />} />
          <Route path="/exit-survey" element={<ExitSurvey />} />
          <Route path="/retention" element={<Retention />} />
          <Route path="/subscription-paused" element={<SubscriptionPaused />} />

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
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
