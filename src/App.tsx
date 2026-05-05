import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NotFound from "@/pages/not-found";

import Dashboard from "@/pages/Dashboard";
import LeadsList from "@/pages/LeadsList";
import LeadDetail from "@/pages/LeadDetail";
import NewLead from "@/pages/NewLead";
import ImportLeads from "@/pages/ImportLeads";
import ReferToQuote from "@/pages/ReferToQuote";
import ProspectsList from "@/pages/ProspectsList";
import ProspectDetail from "@/pages/ProspectDetail";
import QuotesList from "@/pages/QuotesList";
import QuoteDetail from "@/pages/QuoteDetail";
import CreateQuote from "@/pages/CreateQuote";
import CreateQuoteAir from "@/pages/CreateQuoteAir";
import FollowUpsPipeline from "@/pages/FollowUpsPipeline";
import SetMeeting from "@/pages/SetMeeting";
import BookingList from "@/pages/BookingList";
import BookingDetail from "@/pages/BookingDetail";
import CreateBooking from "@/pages/CreateBooking";
import JobsList from "@/pages/JobsList";
import JobDetail from "@/pages/JobDetail";
import InvoicesPayments from "@/pages/InvoicesPayments";
import ClientBase from "@/pages/ClientBase";
import PortsLocations from "@/pages/PortsLocations";
import WorkReports from "@/pages/WorkReports";
import Settings from "@/pages/Settings";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/leads/new" component={NewLead} />
      <Route path="/leads/import" component={ImportLeads} />
      <Route path="/leads/:id/refer-to-quote" component={ReferToQuote} />
      <Route path="/leads/:id" component={LeadDetail} />
      <Route path="/leads" component={LeadsList} />
      <Route path="/prospects/:id" component={ProspectDetail} />
      <Route path="/prospects" component={ProspectsList} />
      <Route path="/quotes/new/air" component={CreateQuoteAir} />
      <Route path="/quotes/new" component={CreateQuote} />
      <Route path="/quotes/:id" component={QuoteDetail} />
      <Route path="/quotes" component={QuotesList} />
      <Route path="/follow-ups/set-meeting" component={SetMeeting} />
      <Route path="/follow-ups" component={FollowUpsPipeline} />
      <Route path="/bookings/new" component={CreateBooking} />
      <Route path="/bookings/:id" component={BookingDetail} />
      <Route path="/bookings" component={BookingList} />
      <Route path="/jobs/:id" component={JobDetail} />
      <Route path="/jobs" component={JobsList} />
      <Route path="/invoices" component={InvoicesPayments} />
      <Route path="/clients" component={ClientBase} />
      <Route path="/client-base" component={ClientBase} />
      <Route path="/ports" component={PortsLocations} />
      <Route path="/reports" component={WorkReports} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
