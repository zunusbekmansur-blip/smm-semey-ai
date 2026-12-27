export type Lead = { name: string; business: string; phone: string; service: string; comment: string };
export type LeadErrors = Partial<Record<keyof Lead, string>>;

export function validateLead(lead: Lead): LeadErrors {
  const errors: LeadErrors = {};
  if (lead.name.trim().length < 2) errors.name = "Напишите, как к вам обращаться";
  const digits = lead.phone.replace(/\D/g, "").length;
  if (digits < 10 || digits > 15) errors.phone = "Проверьте номер: нужно не меньше 10 цифр";
  if (!lead.service) errors.service = "Выберите услугу или «Нужен совет»";
  return errors;
}

export function leadMessage(lead: Lead) {
  const rows: [string, string][] = [
    ["Имя", lead.name],
    ["Бизнес", lead.business],
    ["Телефон", lead.phone],
    ["Услуга", lead.service],
    ["Комментарий", lead.comment],
  ];
  const filled = rows.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`);
  return ["Здравствуйте! Заявка с сайта SMM Semey AI.", "", ...filled].join("\n");
}
