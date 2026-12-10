interface ApiErrorResponse {
  readonly ok: false;
  readonly message?: string;
  readonly fieldErrors?: Record<string, string>;
}

interface ApiSuccessResponse {
  readonly ok: true;
  readonly receipt: {
    readonly referenceId: string;
    readonly tabName: string;
    readonly status: string;
  };
}

function clearErrors(form: HTMLFormElement): void {
  const globalErr = form.querySelector<HTMLElement>('[data-form-error]');
  if (globalErr) {
    globalErr.textContent = '';
    globalErr.hidden = true;
  }
  form.querySelectorAll<HTMLElement>('[data-field-error]').forEach((el) => {
    el.textContent = '';
    el.hidden = true;
  });
}

function showErrors(
  form: HTMLFormElement,
  message: string,
  fieldErrors?: Record<string, string>,
): void {
  const globalErr = form.querySelector<HTMLElement>('[data-form-error]');
  if (globalErr) {
    globalErr.textContent = message;
    globalErr.hidden = false;
  }
  if (!fieldErrors) return;
  for (const [key, msg] of Object.entries(fieldErrors)) {
    const el = form.querySelector<HTMLElement>(`[data-field-error="${key}"]`);
    if (el) {
      el.textContent = msg;
      el.hidden = false;
    }
  }
}

export function mountDaftarForm(root: HTMLElement): void {
  const form = root.querySelector<HTMLFormElement>('[data-daftar-form]');
  const successBox = root.querySelector<HTMLElement>('[data-daftar-success]');
  const submitBtn = root.querySelector<HTMLButtonElement>('[data-submit-btn]');
  if (!form || !successBox || !submitBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors(form);
    submitBtn.disabled = true;
    submitBtn.textContent = 'Mengirim...';
    try {
      const response = await fetch('/api/daftar', {
        method: 'POST',
        body: new FormData(form),
      });
      const payload = (await response.json()) as
        ApiSuccessResponse | ApiErrorResponse;
      if (!response.ok || !payload.ok) {
        const errPayload = payload as ApiErrorResponse;
        showErrors(
          form,
          errPayload.message ?? 'Pendaftaran gagal dikirim.',
          errPayload.fieldErrors,
        );
        return;
      }
      const refEl = successBox.querySelector<HTMLElement>('[data-receipt-ref]');
      const tabEl = successBox.querySelector<HTMLElement>('[data-receipt-tab]');
      if (refEl) refEl.textContent = payload.receipt.referenceId;
      if (tabEl) tabEl.textContent = payload.receipt.tabName;
      form.hidden = true;
      successBox.hidden = false;
    } catch {
      showErrors(form, 'Koneksi terganggu. Periksa jaringan lalu coba lagi.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent =
        submitBtn.dataset.defaultLabel ?? 'Kirim Pendaftaran';
    }
  });
}
