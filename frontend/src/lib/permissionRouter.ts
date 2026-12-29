import type { EventCharacteristicId, PermissionItem, ServiceId, VenueSetting } from '../types';

export interface RoutedDepartment {
  key: string;
  departmentEn: string;
  departmentTe: string;
  purposeEn: string;
  purposeTe: string;
  requiredDocs: string[];
  triggeredBy: string;
}

/**
 * Preliminary department-routing helper based on PDF §7.1, §7.3 & §7.4.
 * IMPORTANT: Does NOT invent statutory rules or claim an approval is mandatory or granted.
 * Always flags items as preliminary consultations to confirm directly with each authority.
 */
export function suggestPotentialDepartments(params: {
  guestCount: number;
  venueSetting: VenueSetting;
  eventType: string;
  selectedServices: ServiceId[];
  characteristics?: EventCharacteristicId[];
}): RoutedDepartment[] {
  const chars = new Set<EventCharacteristicId>(params.characteristics ?? []);
  const results: RoutedDepartment[] = [];

  if (params.guestCount >= 250 || params.eventType === 'community') {
    chars.add('large_gathering');
  }
  if (params.selectedServices.includes('catering')) {
    chars.add('food_service');
  }
  if (params.selectedServices.includes('sound_lighting')) {
    chars.add('amplified_sound');
  }
  if (params.selectedServices.includes('led_power')) {
    chars.add('temporary_electrical');
  }
  if (params.selectedServices.includes('seating_tent') && params.venueSetting !== 'indoor') {
    chars.add('temporary_stage');
  }

  // Local civic / municipal consultation (always included for outdoor/public/large gatherings)
  if (params.venueSetting !== 'indoor' || chars.has('large_gathering') || chars.has('temporary_stage')) {
    results.push({
      key: 'local_civic',
      departmentEn: '[Preliminary] Municipal Corporation / Local Authority',
      departmentTe: '[ప్రాథమికం] మునిసిపల్ కార్పొరేషన్ / స్థానిక సంస్థ',
      purposeEn: 'Confirm applicable public-area, sanitation, waste, or temporary-structure rules directly with the local office.',
      purposeTe: 'పబ్లిక్ ప్రాంతం, పారిశుద్ధ్యం లేదా తాత్కాలిక నిర్మాణ నియమాలను స్థానిక కార్యాలయంతో నిర్ధారించుకోండి.',
      requiredDocs: ['ID proof (placeholder)', 'Venue / site note (placeholder)', 'Event schedule summary'],
      triggeredBy: params.venueSetting !== 'indoor' ? 'Outdoor/mixed venue' : 'Event scale',
    });
  }

  // Police / Traffic
  if (chars.has('large_gathering') || chars.has('public_road_use') || chars.has('amplified_sound')) {
    results.push({
      key: 'police_traffic',
      departmentEn: '[Preliminary] Police & Traffic Authority',
      departmentTe: '[ప్రాథమికం] పోలీస్ & ట్రాఫిక్ శాఖ',
      purposeEn: 'Confirm whether crowd, traffic, parking, or amplified-sound intimation applies for your event location and hours.',
      purposeTe: 'జనసమూహం, ట్రాఫిక్, పార్కింగ్ లేదా సౌండ్ సిస్టమ్ నియమాలు వర్తిస్తాయో లేదో నేరుగా నిర్ధారించుకోండి.',
      requiredDocs: ['Organiser ID proof (placeholder)', 'Expected guest count & timing', 'Road / parking sketch (if applicable)'],
      triggeredBy: chars.has('public_road_use')
        ? 'Public-road use'
        : chars.has('amplified_sound')
          ? 'Amplified sound'
          : 'Large gathering',
    });
  }

  // Fire Services
  if (chars.has('temporary_stage') || chars.has('fireworks_effects') || params.guestCount >= 300) {
    results.push({
      key: 'fire_safety',
      departmentEn: '[Preliminary] Fire Services Consultation',
      departmentTe: '[ప్రాథమికం] అగ్నిమాపక & భద్రతా సంప్రదింపు',
      purposeEn: 'Confirm applicable fire-safety checks for temporary stages, pandals, large gatherings, or special effects.',
      purposeTe: 'తాత్కాలిక స్టేజ్, పందిరి లేదా ప్రత్యేక ఎఫెక్ట్‌లకు అగ్ని భద్రతా నియమాలను నిర్ధారించుకోండి.',
      requiredDocs: ['Venue layout / exits sketch (placeholder)', 'Stage / tent specs (if applicable)'],
      triggeredBy: chars.has('fireworks_effects')
        ? 'Fireworks / special effects'
        : chars.has('temporary_stage')
          ? 'Temporary stage / tent'
          : 'Guest count 300+',
    });
  }

  // Temporary Electrical
  if (chars.has('temporary_electrical')) {
    results.push({
      key: 'electrical',
      departmentEn: '[Preliminary] Electrical Authority',
      departmentTe: '[ప్రాథమికం] విద్యుత్ శాఖ సంప్రదింపు',
      purposeEn: 'Confirm whether temporary power, LED wall load, or generator safety consultation applies.',
      purposeTe: 'తాత్కాలిక విద్యుత్ లేదా జనరేటర్ భద్రతా నియమాలను నిర్ధారించుకోండి.',
      requiredDocs: ['Power / generator load note (placeholder)', 'Vendor technician details (placeholder)'],
      triggeredBy: 'Temporary electrical / generator',
    });
  }

  // Food Safety
  if (chars.has('food_service')) {
    results.push({
      key: 'food_safety',
      departmentEn: '[Preliminary] Food Safety & Health Consultation',
      departmentTe: '[ప్రాథమికం] ఆహార భద్రత & ఆరోగ్య సంప్రదింపు',
      purposeEn: 'Confirm catering hygiene / food-safety applicability with the caterer and relevant authority.',
      purposeTe: 'క్యాటరింగ్ పరిశుభ్రత & ఆహార భద్రతా వివరాలను క్యాటరర్ మరియు సంబంధిత శాఖతో నిర్ధారించుకోండి.',
      requiredDocs: ['Caterer details (placeholder)', 'Menu & serving headcount note'],
      triggeredBy: 'Food service / catering',
    });
  }

  // Fallback general consultation so every submitted event still has a calm reminder
  if (results.length === 0) {
    results.push({
      key: 'general_check',
      departmentEn: '[Preliminary] Venue / Local Authority Check',
      departmentTe: '[ప్రాథమికం] వేదిక / స్థానిక అధికారుల నిర్ధారణ',
      purposeEn: 'Confirm directly with your venue manager and local authority whether any event intimation applies.',
      purposeTe: 'ఏదైనా అనుమతి లేదా సమాచారం అవసరమా అని మీ వేదిక నిర్వాహకులు మరియు స్థానిక అధికారులతో నిర్ధారించుకోండి.',
      requiredDocs: ['Event schedule summary', 'ID proof (placeholder)'],
      triggeredBy: 'General indoor event',
    });
  }

  return results;
}

export function buildPermissionItemsForEvent(params: {
  eventId: string;
  customerId: string;
  guestCount: number;
  venueSetting: VenueSetting;
  eventType: string;
  selectedServices: ServiceId[];
  characteristics?: EventCharacteristicId[];
}): PermissionItem[] {
  const now = new Date().toISOString();
  const routed = suggestPotentialDepartments(params);
  return routed.map((r, idx) => ({
    id: `perm-${params.eventId}-${r.key}-${idx}`,
    eventId: params.eventId,
    customerId: params.customerId,
    departmentPlaceholderEn: r.departmentEn,
    departmentPlaceholderTe: r.departmentTe,
    purposePlaceholderEn: r.purposeEn,
    purposePlaceholderTe: r.purposeTe,
    requiredDocs: r.requiredDocs,
    status: 'not_started',
    submissionChannel: 'external_manual',
    triggeredBy: r.triggeredBy,
    auditTrail: [
      {
        id: `aud-${Date.now()}-${idx}`,
        at: now,
        actor: 'system',
        actionEn: `Preliminary consultation flagged (${r.triggeredBy}). Confirm requirement with the department.`,
        actionTe: `ప్రాథమిక సంప్రదింపుగా గుర్తించబడింది (${r.triggeredBy}). శాఖతో నేరుగా నిర్ధారించండి.`,
      },
    ],
    isPlaceholder: true,
    isSample: false,
    createdAt: now,
    updatedAt: now,
  }));
}
