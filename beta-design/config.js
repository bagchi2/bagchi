/* Deployment settings. The authorized original design/content are unchanged.
   Fill these in before publishing your customized copy. Never put secrets here. */
window.PORTFOLIO_CONFIG = {
  // Leave blank until you have replaced original portfolio identity and metadata.
  siteUrl: "",
  // WhatsApp number that receives enquiries: country code + number, digits only.
  // Example for India: "919876543210"
  whatsappNumber: "",
  contactEmail: "",
  contactName: "Rishi",
  // Optional URL receiving URL-encoded form-name, subject, fit, budget_label, name,
  // email, phone, service, currency, budget, timeline, client_type, website, project.
  // e.g. "./send.php" or your own HTTPS handler. For Netlify Forms set "./".
  enquiryEndpoint: "",
  // Optional GA4 measurement ID. Original owner's tracking is disconnected.
  analyticsId: "",
  defaultCurrency: "auto", // auto, INR, USD, GBP
  budgets: {
    USD: ["$500", "Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000 or more"],
    GBP: ["£400", "Under £400", "£400 – £1,200", "£1,200 – £4,000", "£4,000 or more"],
    INR: ["₹45,000", "Under ₹45,000", "₹45,000 – ₹1.25 lakh", "₹1.25 – ₹4 lakh", "₹4 lakh or more"]
  }
};
