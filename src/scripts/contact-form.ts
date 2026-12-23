/**
 * Formulario de contacto (RF4): validación de campos obligatorios y email,
 * y mensaje de éxito o error.
 *
 * Envío: si el formulario trae `data-endpoint`, se manda ahí como JSON (servicio externo o API propia).
 * Si no, abre el programa de correo con el mensaje ya escrito.
 */
type FieldName = 'name' | 'email' | 'message';

interface Messages {
  fields: {
    name: { required: string };
    email: { required: string; invalid: string };
    message: { required: string; tooShort: string };
  };
  sending: string;
  submit: string;
  success: string;
  mailtoOpened: string;
  error: string;
  mailSubject: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE = 10;

export function initContactForm(form: HTMLFormElement): void {
  const msg: Messages = JSON.parse(form.dataset.messages ?? '{}');
  const endpoint = form.dataset.endpoint?.trim() ?? '';
  const contactEmail = form.dataset.email ?? '';
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const names: FieldName[] = ['name', 'email', 'message'];
  const field = (n: FieldName) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement;
  let submitted = false;
  // La validación la hace este script. Sin JavaScript queda la del navegador y el envío normal (POST).
  form.noValidate = true;

  /** Devuelve el error del campo o '' si es válido. */
  const errorFor = (n: FieldName): string => {
    const value = field(n).value.trim();
    if (!value) return msg.fields[n].required;
    if (n === 'email' && !EMAIL_RE.test(value)) return msg.fields.email.invalid;
    if (n === 'message' && value.length < MIN_MESSAGE) return msg.fields.message.tooShort;
    return '';
  };

  /** Muestra u oculta el error bajo el campo. Devuelve true si es válido. */
  const showError = (n: FieldName): boolean => {
    const error = errorFor(n);
    const input = field(n);
    const box = document.getElementById(`${input.id}-error`)!;
    input.setAttribute('aria-invalid', String(Boolean(error)));
    box.textContent = error;
    box.hidden = !error;
    return !error;
  };

  const setStatus = (text: string, type: 'success' | 'error' | 'info' | '') => {
    status.textContent = text;
    status.dataset.type = type;
  };

  // Validación al salir del campo (si ya tiene algo) y en directo tras el primer intento de envío
  names.forEach((n) => {
    const input = field(n);
    input.addEventListener('blur', () => {
      if (submitted || input.value.trim()) showError(n);
    });
    input.addEventListener('input', () => {
      if (submitted || input.getAttribute('aria-invalid') === 'true') showError(n);
    });
  });

  // La rueda dentro del mensaje desplaza el texto si no cabe, en lugar de cambiar de sección
  const area = field('message') as HTMLTextAreaElement;
  area.addEventListener(
    'wheel',
    (e: WheelEvent) => {
      const canScroll =
        (e.deltaY < 0 && area.scrollTop > 0) ||
        (e.deltaY > 0 && area.scrollTop + area.clientHeight < area.scrollHeight);
      if (canScroll) e.stopPropagation();
    },
    { passive: true },
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitted = true;
    setStatus('', '');

    const results = names.map((n) => showError(n));
    const firstInvalid = names.find((_, i) => !results[i]);
    if (firstInvalid) {
      field(firstInvalid).focus();
      return;
    }

    // Si un bot ha rellenado el campo trampa, se finge éxito sin enviar nada
    const trap = form.elements.namedItem('website') as HTMLInputElement | null;
    if (trap?.value) {
      setStatus(msg.success, 'success');
      form.reset();
      return;
    }

    const data = {
      name: field('name').value.trim(),
      email: field('email').value.trim(),
      message: field('message').value.trim(),
    };

    // Sin servicio de envío configurado: abre el programa de correo con el mensaje
    if (!endpoint) {
      const subject = encodeURIComponent(`${msg.mailSubject}: ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      setStatus(msg.mailtoOpened, 'info');
      return;
    }

    submit.disabled = true;
    submit.textContent = msg.sending;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // `_subject` es el asunto del correo que envía Formspree
        body: JSON.stringify({ ...data, _subject: `${msg.mailSubject}: ${data.name}` }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus(msg.success, 'success');
      form.reset();
      submitted = false;
      names.forEach((n) => field(n).removeAttribute('aria-invalid'));
    } catch {
      setStatus(`${msg.error} ${contactEmail}.`, 'error');
    } finally {
      submit.disabled = false;
      submit.textContent = msg.submit;
    }
  });
}
