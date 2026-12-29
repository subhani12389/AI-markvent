export type Language = 'en' | 'te';

export type UserRole = 'customer' | 'vendor' | 'staff';

export type VerificationStatus = 'verified' | 'pending' | 'rejected';

export type EventStatus =
  | 'draft'
  | 'submitted'
  | 'quotes_received'
  | 'confirmed'
  | 'completed'
  | 'cancelled';

export type VenueSetting = 'indoor' | 'outdoor' | 'both';

export type QuotationStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'changes_requested';

export type ChangeRequestType = 'change' | 'cancellation';
export type ChangeRequestStatus = 'open' | 'acknowledged' | 'resolved';

export type NotificationType =
  | 'new_quotation'
  | 'status_change'
  | 'quote_action'
  | 'change_request'
  | 'permission_update'
  | 'support_update';

export type DocumentCategory =
  | 'checklist'
  | 'receipt'
  | 'noc'
  | 'id_proof'
  | 'venue_layout'
  | 'other';

export type PermissionStatus =
  | 'not_started'
  | 'preparing'
  | 'submitted'
  | 'clarification_needed'
  | 'resubmitted'
  | 'approved'
  | 'rejected';

export type PaymentStatus =
  | 'pending'
  | 'partially_paid'
  | 'paid'
  | 'refund_pending'
  | 'refunded';

export type TicketCategory =
  | 'booking'
  | 'quotation'
  | 'permission'
  | 'payment'
  | 'vendor_issue'
  | 'other';

export type TicketStatus = 'open' | 'in_review' | 'resolved';

export type CustomerSegment =
  | 'individual'
  | 'corporate'
  | 'institution'
  | 'association';

export type EventCharacteristicId =
  | 'large_gathering'
  | 'temporary_stage'
  | 'public_road_use'
  | 'temporary_electrical'
  | 'food_service'
  | 'amplified_sound'
  | 'fireworks_effects';

export type ServiceId =
  | 'venue'
  | 'decor'
  | 'catering'
  | 'sound_lighting'
  | 'led_power'
  | 'photography'
  | 'seating_tent'
  | 'priest_rituals'
  | 'hospitality'
  | 'transport_stay'
  | 'event_manager';

export interface UserProfile {
  id: string;
  role: UserRole;
  fullName: string;
  customerSegment?: CustomerSegment;
  organisationName?: string;
  phone?: string;
  email?: string;
  preferredLanguage: Language;
  consentAcceptedAt?: string;
  consentVersion?: string;
  vendorId?: string;
  isDemo?: boolean;
}

export interface VendorProfile {
  id: string;
  userId?: string;
  businessName: string;
  businessNameTe: string;
  categoryIds: ServiceId[];
  mandal: string;
  serviceRadiusKm?: number;
  maxGuestCapacity?: number;
  availabilityStatus?: 'available' | 'limited' | 'booked';
  aboutEn: string;
  aboutTe: string;
  yearsExperience: number;
  verificationStatus: VerificationStatus;
  docsVerified?: boolean;
  fieldVerified?: boolean;
  adminEvaluated?: boolean;
  verifiedAt?: string;
  contactPhone: string;
  contactEmail: string;
  completedEventsCount: number;
  isSample?: boolean;
}

export interface EventRequest {
  id: string;
  referenceCode: string;
  customerId: string;
  title: string;
  eventType: string;
  eventDate: string; // YYYY-MM-DD
  eventEndDate?: string;
  mandal: string;
  locality: string;
  venueSetting: VenueSetting;
  venueName?: string;
  guestCount: number;
  characteristics?: EventCharacteristicId[];
  selectedServices: ServiceId[];
  serviceBudgets: Partial<Record<ServiceId, number>>;
  totalPlannedBudget: number;
  notes?: string;
  status: EventStatus;
  acceptedQuotationId?: string;
  submittedAt?: string;
  createdAt: string;
  updatedAt: string;
  isSample?: boolean;
}

export interface QuoteLineItem {
  serviceId: ServiceId;
  description: string;
  amount: number;
}

export interface Quotation {
  id: string;
  eventId: string;
  vendorId: string;
  totalPrice: number;
  includedServices: ServiceId[];
  lineItems: QuoteLineItem[];
  terms: string;
  notes?: string;
  customerFeedback?: string;
  validUntil: string; // YYYY-MM-DD
  status: QuotationStatus;
  createdAt: string;
  updatedAt: string;
  isSample?: boolean;
}

export interface ChangeRequest {
  id: string;
  eventId: string;
  customerId: string;
  requestType: ChangeRequestType;
  reason: string;
  details?: string;
  status: ChangeRequestStatus;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  eventId?: string;
  type: NotificationType;
  titleEn: string;
  titleTe: string;
  bodyEn: string;
  bodyTe: string;
  readAt?: string;
  createdAt: string;
}

export interface EventDocument {
  id: string;
  eventId: string;
  ownerId: string;
  title: string;
  category: DocumentCategory;
  fileName: string;
  storagePath: string;
  mimeType: string;
  sizeBytes: number;
  uploadedByRole: UserRole;
  authorizedNote: string;
  dataUrl?: string; // Demo Mode local preview/download URL (small files only)
  isSample?: boolean;
  createdAt: string;
}

export interface AuditEntry {
  id: string;
  at: string;
  actor: 'customer' | 'staff' | 'system';
  actionEn: string;
  actionTe: string;
}

export interface PermissionItem {
  id: string;
  eventId: string;
  customerId: string;
  departmentPlaceholderEn: string;
  departmentPlaceholderTe: string;
  purposePlaceholderEn: string;
  purposePlaceholderTe: string;
  requiredDocs: string[];
  status: PermissionStatus;
  submissionChannel?: 'external_manual' | 'assisted_by_team';
  triggeredBy?: string;
  staffNote?: string;
  clarificationRequest?: string;
  customerResponse?: string;
  resubmittedAt?: string;
  auditTrail?: AuditEntry[];
  isPlaceholder: boolean;
  isSample?: boolean;
  updatedAt: string;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  eventId: string;
  customerId: string;
  invoiceNumber: string;
  description: string;
  totalAmount: number;
  paidAmount: number;
  refundAmount: number;
  paymentStatus: PaymentStatus;
  paymentMethodNote: string;
  issuedDate: string;
  isSample?: boolean;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  ticketCode: string;
  customerId: string;
  eventId?: string;
  category: TicketCategory;
  subject: string;
  description: string;
  status: TicketStatus;
  staffResponse?: string;
  isSample?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VendorReview {
  id: string;
  eventId: string;
  vendorId: string;
  customerId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}
