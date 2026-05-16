export default {
  title: 'Componentes/Botão',
  argTypes: {
    label:    { control: 'text',    defaultValue: 'Confirmar' },
    variante: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    tamanho:  { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    fullWidth:{ control: 'boolean' },
  },
};

const baseStyle = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .kds-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 24px;
      border-radius: 30px;
      font-family: 'Inter', sans-serif;
      font-size: 0.875rem;
      font-weight: 600;
      letter-spacing: 0.3px;
      cursor: pointer;
      border: 2px solid transparent;
      transition: all 0.2s;
      text-decoration: none;
    }
    .kds-btn--primary  { background: #0A9F82; color: #fff; border-color: #0A9F82; }
    .kds-btn--primary:hover  { background: #077563; border-color: #077563; }
    .kds-btn--secondary { background: transparent; color: #0A9F82; border-color: #0A9F82; }
    .kds-btn--secondary:hover { background: #F0F6F5; }
    .kds-btn--ghost  { background: transparent; color: #0A9F82; border-color: transparent; }
    .kds-btn--ghost:hover { background: #F0F6F5; }
    .kds-btn--danger { background: #FF6060; color: #fff; border-color: #FF6060; }
    .kds-btn--danger:hover { background: #E51D1D; }
    .kds-btn--sm  { padding: 8px 16px; font-size: 0.8rem; border-radius: 24px; }
    .kds-btn--lg  { padding: 16px 32px; font-size: 1rem; border-radius: 36px; }
    .kds-btn--full { width: 100%; }
    .kds-btn:disabled {
      background: #BDBDBD !important;
      border-color: #BDBDBD !important;
      color: #fff !important;
      cursor: not-allowed;
      opacity: 0.7;
    }
  </style>
`;

export const Interativo = ({ label, variante, tamanho, disabled, fullWidth }) => {
  const sizeClass = tamanho === 'sm' ? 'kds-btn--sm' : tamanho === 'lg' ? 'kds-btn--lg' : '';
  const fullClass = fullWidth ? 'kds-btn--full' : '';
  return `
    ${baseStyle}
    <div style="padding: 32px; display: flex; align-items: center; justify-content: center">
      <button
        class="kds-btn kds-btn--${variante} ${sizeClass} ${fullClass}"
        ${disabled ? 'disabled' : ''}
      >
        ${label}
      </button>
    </div>
  `;
};
Interativo.args = { label: 'Confirmar', variante: 'primary', tamanho: 'md', disabled: false, fullWidth: false };

export const TodasVariantes = () => `
  ${baseStyle}
  <div style="padding: 32px; display: flex; flex-direction: column; gap: 40px; font-family: Inter, sans-serif">

    <div>
      <div style="font-size:0.7rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#5E6772;margin-bottom:16px">Variantes</div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button class="kds-btn kds-btn--primary">Primary</button>
        <button class="kds-btn kds-btn--secondary">Secondary</button>
        <button class="kds-btn kds-btn--ghost">Ghost</button>
        <button class="kds-btn kds-btn--danger">Danger</button>
      </div>
    </div>

    <div>
      <div style="font-size:0.7rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#5E6772;margin-bottom:16px">Tamanhos</div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button class="kds-btn kds-btn--primary kds-btn--sm">Small</button>
        <button class="kds-btn kds-btn--primary">Medium</button>
        <button class="kds-btn kds-btn--primary kds-btn--lg">Large</button>
      </div>
    </div>

    <div>
      <div style="font-size:0.7rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#5E6772;margin-bottom:16px">Estado desabilitado</div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button class="kds-btn kds-btn--primary" disabled>Primary</button>
        <button class="kds-btn kds-btn--secondary" disabled>Secondary</button>
        <button class="kds-btn kds-btn--ghost" disabled>Ghost</button>
      </div>
    </div>

    <div style="max-width:360px">
      <div style="font-size:0.7rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#5E6772;margin-bottom:16px">Full Width (CTA)</div>
      <button class="kds-btn kds-btn--primary kds-btn--full kds-btn--lg">Solicitar empréstimo</button>
    </div>

  </div>
`;
TodasVariantes.storyName = 'Todas as Variantes';
