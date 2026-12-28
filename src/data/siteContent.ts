import { Boxes, MapPin, MessageCircle, Plane, Send, ShieldCheck, Ship, ShoppingCart, Truck, Warehouse } from 'lucide-react';

export const WHATSAPP_NUMBER = '918438185811';

export const globalStatistics = [
  { value: 100, suffix: '+', label: 'Countries Served', supporting: 'Global Reach', icon: 'countries' },
  { value: 1000, suffix: '+', label: 'Destinations Covered', supporting: 'Worldwide Connectivity', icon: 'destinations' },
  { value: 1200, suffix: '+', label: 'Shipments Handled', supporting: 'Operational Experience', icon: 'shipments' },
  { value: 4, suffix: '', label: 'Transport Modes', supporting: 'Air · Ocean · Road · Rail', icon: 'modes' },
] as const;

export const services = [
  { title: 'Freight Forwarding', copy: 'Air, ocean, road and multimodal freight options for domestic and international cargo movement.', icon: Plane, link: 'Discuss freight requirements' },
  { title: 'Warehousing & Distribution', copy: 'Storage, inventory handling, fulfilment and distribution support designed around your supply chain.', icon: Warehouse, link: 'Discuss storage requirements' },
  { title: 'Customs Clearance', copy: 'Customs brokerage and trade-compliance assistance for smoother import and export operations.', icon: ShieldCheck, link: 'Discuss clearance requirements' },
  { title: 'E-commerce Logistics', copy: 'Logistics support for e-commerce movement, distribution and last-mile delivery requirements.', icon: ShoppingCart, link: 'Discuss e-commerce needs' },
];

export const industries = [
  ['01 / INDUSTRIAL', 'Manufacturing & Engineering', 'Freight movement and logistics coordination for components, equipment and industrial cargo.'],
  ['02 / TRADE', 'Importers & Exporters', 'Freight forwarding and customs clearance support for international trade requirements.'],
  ['03 / COMMERCE', 'Retail & E-commerce', 'Storage, distribution and delivery support for inventory and customer fulfilment.'],
  ['04 / CONSUMER', 'FMCG & Consumer Goods', 'Movement and distribution planning for regular and high-volume goods flows.'],
  ['05 / SPECIALISED', 'Project & Heavy Cargo', 'Discuss dimensions, handling constraints and route planning for specialised cargo.'],
  ['06 / YOUR BUSINESS', 'Other Business Requirements', 'Have a different logistics challenge? Share the details and let the team assess your needs.'],
];

export const faqs = [
  ['Can I get a confirmed price on this website?', 'This website prepares an enquiry, not a binding quotation. Final pricing depends on shipment details, route availability, cargo characteristics and applicable charges.'],
  ['Do I need to create an account or book online?', 'No. This is an enquiry website. You can share your requirements through WhatsApp and speak directly with the Zenith team.'],
  ['Can Zenith support recurring business shipments?', 'Use the shipment frequency field to describe your expected volume. The sales team can discuss recurring or larger-scale requirements with you.'],
  ['Can I enquire about a route not listed here?', 'Yes. Enter your origin and destination in the enquiry form. Zenith can confirm whether the requested service and route are available.'],
];

export const processSteps = [
  { num: '01', title: 'Choose a service', copy: 'Select freight forwarding, warehousing, customs clearance or another requirement.', icon: Boxes },
  { num: '02', title: 'Share shipment details', copy: 'Provide origin, destination, cargo type, weight and shipment frequency.', icon: MapPin },
  { num: '03', title: 'Send via WhatsApp', copy: 'Review your enquiry summary and send it to the Zenith team.', icon: Send },
  { num: '04', title: 'Speak with the team', copy: 'A Zenith representative can follow up to discuss pricing and serviceability.', icon: MessageCircle },
];

export const coveragePoints = [
  { title: 'Air Freight', copy: 'International and domestic cargo options', icon: Plane },
  { title: 'Ocean Freight', copy: 'FCL / LCL route discussions', icon: Ship },
  { title: 'Road Transport', copy: 'Domestic movement requirements', icon: Truck },
  { title: 'Customs Support', copy: 'Import and export clearance', icon: ShieldCheck },
];
