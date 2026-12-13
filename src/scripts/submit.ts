const messages = {
  en: { sending: 'Sending...', ok: 'Thank you. Your request was received and Mr. Andrade will contact you soon.', err: 'Something went wrong. Please call or email us directly.' },
  es: { sending: 'Enviando...', ok: 'Gracias. Recibimos tu solicitud y Mr. Andrade se comunicará contigo pronto.', err: 'Algo salió mal. Por favor llámanos o escríbenos directamente.' },
};

export async function submitForm(form: HTMLFormElement) {
  const lang = (form.dataset.lang === 'es' ? 'es' : 'en') as 'en' | 'es';
  const m = messages[lang];
  const status = form.querySelector<HTMLElement>('[data-status]');
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const label = btn?.textContent;
  if (btn) { btn.disabled = true; btn.textContent = m.sending; }

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!res.ok) throw new Error(String(res.status));
    form.querySelectorAll('fieldset, [data-next], [data-back], button[type="submit"]').forEach((el) => el.classList.add('hidden'));
    show(status, m.ok, true);
  } catch {
    show(status, m.err, false);
    if (btn) { btn.disabled = false; btn.textContent = label ?? ''; }
  }
}

function show(el: HTMLElement | null, text: string, ok: boolean) {
  if (!el) return;
  el.textContent = text;
  el.classList.remove('hidden');
  el.classList.toggle('bg-cobalt/10', ok);
  el.classList.toggle('text-navy', ok);
  el.classList.toggle('bg-red-50', !ok);
  el.classList.toggle('text-red-800', !ok);
}
