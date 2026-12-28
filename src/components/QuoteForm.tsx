import { memo, useCallback, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Package, Plane, Ship } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/siteContent';
import { EnquiryApiError, submitEnquiry } from '../services/enquiryService';
import { FormSelect } from './FormSelect';

type Values = Record<string, string | boolean>;
type Spec = { key: string; label: string; type?: string; options?: string[]; placeholder?: string; required?: boolean; wide?: boolean };
const services = ['Air Freight', 'Ocean Freight', 'Not Sure / Please Advise', 'Freight Forwarding', 'Warehousing & Distribution', 'Customs Clearance', 'E-commerce Logistics', 'Other'];
const cargoTypes = ['General Cargo', 'Fragile Goods', 'Perishable Goods', 'Hazardous / Restricted Cargo (serviceability to be confirmed)', 'Temperature-Controlled Cargo', 'Oversized / Heavy Cargo', 'Other'];
const containers = ['20 Feet Standard', '20 Feet High Cube', '40 Feet Standard', '40 Feet High Cube', '20 Feet Flat Rack With Sides', '20 Feet Flat Rack Without Sides', '40 Feet Flat Rack With Sides', '40 Feet Flat Rack Without Sides', '20 Feet Open Top', '40 Feet Open Top', '20 Feet Reefer', '40 Feet Reefer'];
const incoterms = ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP', 'FAS', 'FOB', 'CFR', 'CIF'];
const initial: Values = { service: '', mode: '', originAddress: '', originCity: '', originPostal: '', destinationAddress: '', destinationCity: '', destinationPostal: '', pickup: false, delivery: false, cargo: 'General Cargo', cargoOther: '', approxWeight: '', weightUnit: 'kg', approxVolume: '', volumeUnit: 'CBM', packages: '', frequency: '', timeline: '', date: '', measure: 'kg / cm', quantity: '', weight: '', length: '', width: '', height: '', commodity: '', incoterm: '', cargoNotes: '', firstName: '', lastName: '', company: '', countryCode: '+91', phone: '', email: '', businessAddress: '', additionalNotes: '', consent: false };

type FieldProps = { spec: Spec; values: Values; errors: Record<string, string>; set: (key: string, value: string | boolean) => void };
const Field = memo(function Field({ spec, values, errors, set }: FieldProps) {
  const id = 'quote-' + spec.key;
  const errorId = `${id}-error`;
  const value = String(values[spec.key] ?? '');
  return <div className={'field ' + (spec.wide ? 'field-full' : '')}><label htmlFor={id}>{spec.label}{spec.required ? ' *' : ''}</label>
    {spec.type === 'select' ? <FormSelect id={id} name={spec.key} value={value} options={spec.options ?? []} placeholder="Select an option" invalid={Boolean(errors[spec.key])} describedBy={errors[spec.key] ? errorId : undefined} onChange={(next) => set(spec.key, next)} /> : spec.type === 'textarea' ? <textarea id={id} name={spec.key} data-autofill-key={spec.key} aria-invalid={Boolean(errors[spec.key])} aria-describedby={errors[spec.key] ? errorId : undefined} value={value} placeholder={spec.placeholder} onChange={(e) => set(spec.key, e.target.value)} /> : <input id={id} name={spec.key} data-autofill-key={spec.key} aria-invalid={Boolean(errors[spec.key])} aria-describedby={errors[spec.key] ? errorId : undefined} type={spec.type || 'text'} value={value} placeholder={spec.placeholder} onChange={(e) => set(spec.key, e.target.value)} />}
    {errors[spec.key] && <small id={errorId} className="field-error">{errors[spec.key]}</small>}
  </div>;
}, (previous, next) => {
  const before = previous.spec;
  const after = next.spec;
  const sameOptions = before.options === after.options || (before.options?.length === after.options?.length && (before.options?.every((option, index) => option === after.options?.[index]) ?? false));
  return previous.set === next.set && previous.values[before.key] === next.values[after.key] && previous.errors[before.key] === next.errors[after.key] &&
    before.key === after.key && before.label === after.label && before.type === after.type && before.placeholder === after.placeholder &&
    before.required === after.required && before.wide === after.wide && sameOptions;
});

const text = (key: string, label: string, placeholder = '', required = false, type = 'text'): Spec => ({ key, label, placeholder, required, type });

export function QuoteForm({ selectedService }: { selectedService: string }) {
  const [values, setValues] = useState<Values>({ ...initial, service: services.includes(selectedService) ? selectedService : selectedService });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [handoff, setHandoff] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const submissionLock = useRef(false);
  const set = useCallback((key: string, value: string | boolean) => { setValues((old) => ({ ...old, [key]: value })); setErrors((old) => { const next = { ...old }; delete next[key]; return next; }); }, []);
  const service = String(values.service);
  const air = service === 'Air Freight' || (service !== 'Ocean Freight' && values.mode === 'Air Freight');
  const ocean = service === 'Ocean Freight' || (service !== 'Air Freight' && values.mode === 'Ocean Freight');
  const detailed = air || ocean;

  const validate = () => {
    const next: Record<string, string> = {};
    if (step === 0) {
      if (!service) next.service = 'Choose a service to continue.';
      if (!String(values.originAddress).trim() && !String(values.originCity).trim()) next.originCity = 'Enter an origin address or city.';
      if (!String(values.destinationAddress).trim() && !String(values.destinationCity).trim()) next.destinationCity = 'Enter a destination address or city.';
      if (detailed && !String(values.originPostal).trim()) next.originPostal = 'Enter the origin postcode.';
      if (detailed && !String(values.destinationPostal).trim()) next.destinationPostal = 'Enter the destination postcode.';
      if (detailed && (!Number(values.quantity) || Number(values.quantity) < 1)) next.quantity = 'Enter a quantity greater than zero.';
      if (detailed && (!Number(values.weight) || Number(values.weight) <= 0)) next.weight = 'Enter a weight greater than zero.';
      if (detailed && !values.incoterm) next.incoterm = 'Select an Incoterm.';
      ['length', 'width', 'height'].forEach((key) => { if (detailed && (!Number(values[key]) || Number(values[key]) <= 0)) next[key] = 'Enter a value greater than zero.'; });
      if (ocean) {
        if (!containers.some((_, i) => values['container_' + i])) next.containers = 'Select at least one container type.';
        containers.forEach((_, i) => { if (values['container_' + i] && (!Number(values['containerQty_' + i]) || Number(values['containerQty_' + i]) < 1)) next['containerQty_' + i] = 'Enter a quantity greater than zero.'; });
      }
      if (values.cargo === 'Other' && !String(values.cargoOther).trim()) next.cargoOther = 'Describe the cargo type.';
    }
    if (step === 1) {
      if (!String(values.firstName).trim()) next.firstName = 'Enter your first name.';
      if (!String(values.company).trim()) next.company = 'Enter your company name.';
      const digits = String(values.phone).replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) next.phone = 'Enter a valid phone number.';
      if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email))) next.email = 'Enter a valid email address.';
    }
    if (step === 2 && !values.consent) next.consent = 'Please confirm consent to continue.';
    setErrors(next);
    if (Object.keys(next).length) { document.querySelector<HTMLElement>('.field-error, .quote-consent.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
    return true;
  };
  const continueStep = () => { if (validate()) { setStep((s) => Math.min(2, s + 1)); setErrors({}); } };
  const edit = (to: number) => { setStep(to); setErrors({}); };

  const send = async () => {
    if (submissionLock.current || !validate()) return;
    submissionLock.current = true;
    setIsSubmitting(true);
    setSubmissionError('');
    const chosen = containers.flatMap((item, i) => values['container_' + i] ? [item + ' x ' + values['containerQty_' + i]] : []);
    const rows = [
      'Hello Zenith Logistics, I would like to discuss a freight quotation.', '',
      'Service: ' + service, 'Preferred mode: ' + (values.mode || 'Not sure / Please advise'),
      'Origin: ' + [values.originAddress, values.originCity, values.originPostal].filter(Boolean).join(', '),
      'Destination: ' + [values.destinationAddress, values.destinationCity, values.destinationPostal].filter(Boolean).join(', '),
      'Pickup / delivery service: ' + (values.pickup ? 'Pickup included' : 'No pickup') + ' / ' + (values.delivery ? 'Delivery included' : 'No delivery'),
      'Cargo: ' + values.cargo + (values.cargoOther ? ': ' + values.cargoOther : ''),
      'Approx weight: ' + (values.approxWeight || 'Not provided') + ' ' + values.weightUnit,
      'Approx volume: ' + (values.approxVolume || 'Not provided') + ' ' + values.volumeUnit,
      'Packages: ' + (values.packages || 'Not provided'), 'Frequency: ' + (values.frequency || 'Not provided'),
      'Timeline: ' + (values.timeline || 'Not provided'), 'Date: ' + (values.date || 'Not specified'),
      detailed ? 'Detailed cargo: qty ' + values.quantity + ', ' + values.weight + ' ' + (String(values.measure).startsWith('kg') ? 'kg' : 'lb') + ', dimensions ' + [values.length, values.width, values.height].join(' x ') + ' ' + (String(values.measure).endsWith('cm') ? 'cm' : 'inch') + ', commodity ' + (values.commodity || 'unspecified') + ', Incoterm ' + values.incoterm : '',
      chosen.length ? 'Containers: ' + chosen.join('; ') : '', 'Cargo notes: ' + (values.cargoNotes || 'None'), 'Additional requirements: ' + (values.additionalNotes || 'None'), '',
      'Contact: ' + values.firstName + ' ' + values.lastName, 'Company: ' + values.company,
      'Phone: ' + values.countryCode + ' ' + values.phone, 'Email: ' + (values.email || 'Not provided'), 'Business address: ' + (values.businessAddress || 'Not provided'),
    ].filter(Boolean).join('\n');
    try {
      // Open WhatsApp during the click event so browser popup blockers do not break the existing handoff.
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(rows), '_blank', 'noopener,noreferrer');
      await submitEnquiry({ ...values });
    } catch (error) {
      setSubmissionError(error instanceof EnquiryApiError
        ? error.message
        : 'The enquiry service could not confirm this request. Your WhatsApp message is still prepared.');
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
      setHandoff(true);
    }
  };

  const routing: Spec[] = [
    text('originAddress', 'Pickup / Origin Address', 'Street, warehouse or pickup point'),
    text('originCity', 'Origin City / Port / Pincode', 'City, port or postcode'),
    text('destinationAddress', 'Delivery / Destination Address', 'Street, warehouse or delivery point'),
    text('destinationCity', 'Destination City / Port / Country', 'City, port or country'),
  ];
  const serviceSection = <><div className="form-section-title">Shipment requirements & cargo details</div><div className="form-grid">
    <Field spec={{ key: 'service', label: 'Service required', type: 'select', options: services, required: true }} values={values} errors={errors} set={set} />
    {!detailed && <Field spec={{ key: 'mode', label: 'Preferred transport mode', type: 'select', options: ['Air Freight', 'Ocean Freight', 'Not Sure / Please Advise'] }} values={values} errors={errors} set={set} />}
    {routing.map((spec) => <Field key={spec.key} spec={spec} values={values} errors={errors} set={set} />)}
    {detailed && <><Field spec={text('originPostal', 'Origin Pincode / Postcode', 'Postal code', true)} values={values} errors={errors} set={set} /><Field spec={text('destinationPostal', 'Destination Pincode / Postcode', 'Postal code', true)} values={values} errors={errors} set={set} /></>}
  </div><div className="quote-check-row"><label htmlFor="quote-pickup"><input id="quote-pickup" name="pickup" data-autofill-key="pickup" type="checkbox" checked={Boolean(values.pickup)} onChange={(e) => set('pickup', e.target.checked)} /> Include pickup service</label><label htmlFor="quote-delivery"><input id="quote-delivery" name="delivery" data-autofill-key="delivery" type="checkbox" checked={Boolean(values.delivery)} onChange={(e) => set('delivery', e.target.checked)} /> Include delivery service</label></div>
  <div className="form-grid"><Field spec={{ key: 'cargo', label: 'Cargo type', type: 'select', options: cargoTypes }} values={values} errors={errors} set={set} />{values.cargo === 'Other' && <Field spec={text('cargoOther', 'Describe cargo type', 'Cargo description', true)} values={values} errors={errors} set={set} />}
    <Field spec={text('approxWeight', 'Approximate weight', 'Estimate')} values={values} errors={errors} set={set} /><Field spec={{ key: 'weightUnit', label: 'Weight unit', type: 'select', options: ['kg', 'lb'] }} values={values} errors={errors} set={set} />
    <Field spec={text('approxVolume', 'Approximate volume', 'Estimate')} values={values} errors={errors} set={set} /><Field spec={{ key: 'volumeUnit', label: 'Volume unit', type: 'select', options: ['CBM', 'CFT'] }} values={values} errors={errors} set={set} />
    <Field spec={text('packages', 'Total quantity / packages', 'e.g. 12 cartons')} values={values} errors={errors} set={set} />
    <Field spec={{ key: 'frequency', label: 'Shipment frequency', type: 'select', options: ['One-time Shipment', 'Daily', 'Weekly', 'Monthly', 'Regular / Recurring', 'Not Yet Decided'] }} values={values} errors={errors} set={set} />
    <Field spec={{ key: 'timeline', label: 'Expected timeline', type: 'select', options: ['As Soon As Possible', 'Within 7 Days', 'Within 15 Days', 'Within 30 Days', 'Flexible / No Fixed Date'] }} values={values} errors={errors} set={set} />
    <Field spec={text('date', 'Preferred shipment date (optional)', '', false, 'date')} values={values} errors={errors} set={set} />
  </div>{detailed && <div className="freight-details"><div className="freight-detail-heading"><div><span className="freight-detail-icon">{air ? <Plane size={18} /> : <Ship size={18} />}</span><div><h3>{air ? 'Air freight cargo details' : 'Ocean freight cargo details'}</h3><p>Share measurements to help the team review your requirements.</p></div></div><div className="measure-select"><span>Units</span><FormSelect name="measure" ariaLabel="Measurement units" value={String(values.measure)} options={['kg / cm', 'lb / inch']} onChange={(next) => set('measure', next)} /></div></div>
    {ocean && <div className="container-picker"><h4>Select container types <span>(select all that apply)</span></h4>{errors.containers && <small className="field-error">{errors.containers}</small>}<div className="container-choice-grid">{containers.map((item, i) => <label key={item} htmlFor={`quote-container-${i}`} className={'container-choice ' + (values['container_' + i] ? 'selected' : '')}><input id={`quote-container-${i}`} name={`container_${i}`} data-autofill-key={`container_${i}`} type="checkbox" checked={Boolean(values['container_' + i])} onChange={(e) => set('container_' + i, e.target.checked)} /><Package size={16} /><b>{item}</b>{values['container_' + i] && <input id={`quote-container-qty-${i}`} className="container-quantity" name={`containerQty_${i}`} data-autofill-key={`containerQty_${i}`} type="number" min="1" placeholder="Qty" value={String(values['containerQty_' + i] || '')} aria-label={item + ' quantity'} onChange={(e) => set('containerQty_' + i, e.target.value)} />}{errors['containerQty_' + i] && <small className="field-error">{errors['containerQty_' + i]}</small>}</label>)}</div></div>}
    <div className="form-grid freight-cargo-grid"><Field spec={text('quantity', 'Quantity', 'Number of pieces', true, 'number')} values={values} errors={errors} set={set} /><Field spec={text('weight', 'Weight (' + (String(values.measure).startsWith('kg') ? 'kg' : 'lb') + ')', 'Total cargo weight', true, 'number')} values={values} errors={errors} set={set} />
    <Field spec={text('length', 'Length (' + (String(values.measure).endsWith('cm') ? 'cm' : 'inch') + ')', '', true, 'number')} values={values} errors={errors} set={set} /><Field spec={text('width', 'Width (' + (String(values.measure).endsWith('cm') ? 'cm' : 'inch') + ')', '', true, 'number')} values={values} errors={errors} set={set} /><Field spec={text('height', 'Height (' + (String(values.measure).endsWith('cm') ? 'cm' : 'inch') + ')', '', true, 'number')} values={values} errors={errors} set={set} />
    <Field spec={text('commodity', 'Commodity', 'What are you shipping?')} values={values} errors={errors} set={set} /><Field spec={{ key: 'incoterm', label: 'Incoterm', type: 'select', options: incoterms, required: true }} values={values} errors={errors} set={set} /><Field spec={{ ...text('cargoNotes', 'Additional notes about cargo', 'Handling notes'), type: 'textarea', wide: true }} values={values} errors={errors} set={set} /></div></div>}</>;

  const reviewPairs: [string, string][] = [['Service', service], ['Preferred mode', String(values.mode || 'Not specified')], ['Origin', [values.originAddress, values.originCity, values.originPostal].filter(Boolean).join(', ')], ['Destination', [values.destinationAddress, values.destinationCity, values.destinationPostal].filter(Boolean).join(', ')], ['Cargo type', String(values.cargo) + (values.cargoOther ? ': ' + values.cargoOther : '')], ['Approx weight / volume', String(values.approxWeight || 'Not provided') + ' ' + values.weightUnit + '; ' + String(values.approxVolume || 'Not provided') + ' ' + values.volumeUnit], ['Packages', String(values.packages || 'Not provided')], ['Frequency / timeline', String(values.frequency || 'Not provided') + ' / ' + String(values.timeline || 'Not provided')]];
  const selectedContainers = containers.flatMap((item, i) => values['container_' + i] ? [item + ' × ' + values['containerQty_' + i]] : []);

  return <div className="quote-card" id="zenith-quote-form" data-autofill-form="zenith-quote">{handoff ? <div className="quote-handoff"><div className="quote-handoff-icon"><Check size={26} /></div><h3>Your enquiry is ready in WhatsApp</h3>{submissionError ? <div className="quote-api-notice is-error" role="alert"><strong>The enquiry API could not confirm this request.</strong><p>{submissionError} Your WhatsApp message is still prepared, so you can send your enquiry directly.</p></div> : <p>The API acknowledged this request, but it does not currently store enquiries or notify sales. Review and send the prefilled WhatsApp message to contact Zenith Logistics.</p>}<button className="button button-light" data-autofill-action="return-to-enquiry" onClick={() => { setHandoff(false); setSubmissionError(''); }}>Return to your enquiry</button></div> : <>
    <div className="quote-stepper">{['Shipment & cargo', 'Business contact', 'Review & submit'].map((title, i) => <button type="button" key={title} onClick={() => i < step && edit(i)} className={'quote-step ' + (i === step ? 'current' : '') + (i < step ? ' complete' : '')}><span>{i < step ? <Check size={14} /> : i + 1}</span><b>{title}</b></button>)}</div><div className="quote-progress"><i style={{ width: ((step + 1) * 100 / 3) + '%' }} /></div>
    {step === 0 && <section id="quote-step-shipment" data-autofill-step="shipment" className="quote-step-panel">{serviceSection}</section>}
    {step === 1 && <section id="quote-step-contact" data-autofill-step="contact" className="quote-step-panel"><div className="form-section-title">Your business contact details</div><p className="quote-step-intro">Who should Zenith contact about this freight enquiry?</p><div className="form-grid">
      <Field spec={text('firstName', 'Contact person / first name', 'First name', true)} values={values} errors={errors} set={set} /><Field spec={text('lastName', 'Last name', 'Last name')} values={values} errors={errors} set={set} />
      <Field spec={text('company', 'Company / organization name', 'Business name', true)} values={values} errors={errors} set={set} />
      <div className="field"><label htmlFor="quote-phone">Phone / WhatsApp number *</label><div className="phone-entry"><FormSelect name="countryCode" ariaLabel="Country calling code" value={String(values.countryCode)} options={['+91', '+1', '+44', '+61', '+65', '+971', '+81', '+49']} onChange={(next) => set('countryCode', next)} /><input id="quote-phone" name="phone" data-autofill-key="phone" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'quote-phone-error' : undefined} type="tel" value={String(values.phone)} placeholder="98765 43210" onChange={(e) => set('phone', e.target.value)} /></div>{errors.phone && <small id="quote-phone-error" className="field-error">{errors.phone}</small>}</div>
      <Field spec={text('email', 'Business email', 'name@company.com', false, 'email')} values={values} errors={errors} set={set} /><Field spec={{ ...text('businessAddress', 'Location / business address', 'Business location'), wide: true }} values={values} errors={errors} set={set} /><Field spec={{ ...text('additionalNotes', 'Additional requirements', 'Anything else the team should know?'), type: 'textarea', wide: true }} values={values} errors={errors} set={set} />
    </div></section>}
    {step === 2 && <section id="quote-step-review" data-autofill-step="review" className="quote-step-panel"><div className="form-section-title">Review your freight enquiry</div><p className="quote-step-intro">Check the details below, then submit the request through WhatsApp.</p><div className="review-groups">
      <ReviewGroup title="Shipment & routing" entries={reviewPairs} onEdit={() => edit(0)} />
      {detailed && <ReviewGroup title={air ? 'Air freight details' : 'Ocean freight details'} onEdit={() => edit(0)} entries={[...(ocean ? [['Containers', selectedContainers.join(', ') || 'None selected'] as [string, string]] : []), ['Quantity / weight', String(values.quantity) + ' / ' + String(values.weight) + ' ' + (String(values.measure).startsWith('kg') ? 'kg' : 'lb')], ['Dimensions', [values.length || '—', values.width || '—', values.height || '—'].join(' × ') + ' ' + (String(values.measure).endsWith('cm') ? 'cm' : 'inch')], ['Commodity / Incoterm', String(values.commodity || 'Not provided') + ' / ' + String(values.incoterm)], ['Cargo notes', String(values.cargoNotes || 'None')]]} />}
      <ReviewGroup title="Business contact" onEdit={() => edit(1)} entries={ [['Contact', String(values.firstName) + ' ' + String(values.lastName)], ['Company', String(values.company)], ['Phone', String(values.countryCode) + ' ' + String(values.phone)], ['Email', String(values.email || 'Not provided')], ['Business address', String(values.businessAddress || 'Not provided')], ['Additional requirements', String(values.additionalNotes || 'None')]] } />
    </div><label htmlFor="quote-consent" className={'quote-consent ' + (errors.consent ? 'has-error' : '')}><input id="quote-consent" name="consent" data-autofill-key="consent" type="checkbox" checked={Boolean(values.consent)} aria-invalid={Boolean(errors.consent)} onChange={(e) => set('consent', e.target.checked)} /><span>I confirm that the information provided is accurate and authorise Zenith Logistics representatives to contact me regarding this freight enquiry.</span></label>{errors.consent && <small className="field-error">{errors.consent}</small>}</section>}
    <div className="quote-form-actions">{step > 0 ? <button type="button" data-autofill-action="back" className="button button-light" onClick={() => edit(step - 1)}><ArrowLeft size={15} /> Back</button> : <span className="required-note">* Required fields</span>}{step < 2 ? <button type="button" data-autofill-action="continue" className="button button-primary" onClick={continueStep}>Continue <ArrowRight size={15} /></button> : <button type="button" data-autofill-action="submit" className="button button-primary" onClick={send} disabled={isSubmitting} aria-busy={isSubmitting}>{isSubmitting ? 'Sending enquiry…' : <>Submit Quotation Request <ArrowUpRight size={15} /></>}</button>}</div>
  </>}</div>;
}

function ReviewGroup({ title, entries, onEdit }: { title: string; entries: [string, string][]; onEdit: () => void }) {
  return <section className="review-group"><div><h3>{title}</h3><button type="button" onClick={onEdit}>Edit</button></div><dl>{entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || 'Not provided'}</dd></div>)}</dl></section>;
}
