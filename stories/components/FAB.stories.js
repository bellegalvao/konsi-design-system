export default {
  title: 'Componentes/FAB',
  argTypes: {
    tamanho:   { control: 'select', options: ['default', 'sm'] },
    estendido: { control: 'boolean' },
    label:     { control: 'text' },
    disabled:  { control: 'boolean' },
  },
};

const css = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .kds-fab {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      width: 70px; height: 70px; border-radius: 50%;
      background: #0A9F82; color: #fff; border: none; cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0px 4px 5px rgba(0,0,0,0.14), 0px 1px 10px rgba(0,0,0,0.12), 0px 2px 4px rgba(0,0,0,0.20);
      font-family: 'Material Symbols Rounded'; font-size: 28px; flex-shrink: 0;
    }
    .kds-fab:hover { background: #077563; }
    .kds-fab:disabled { background: #BDBDBD; box-shadow: none; cursor: not-allowed; }
    .kds-fab--sm { width: 56px; height: 56px; font-size: 22px; }
    .kds-fab--extended {
      width: auto; height: 70px; border-radius: 30px; padding: 0 20px;
      font-family: 'Inter', sans-serif; font-size: 0.875rem; font-weight: 600;
    }
    .kds-fab--extended .fab-icon { font-family: 'Material Symbols Rounded'; font-size: 22px; }

    .section-label {
      font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.08em; color: #5E6772; margin-bottom: 12px;
    }
    .fab-caption { font-family: 'Inter', sans-serif; font-size: 0.7rem; color: #7C7C7C; margin-top: 8px; text-align: center; }
    .col { display: flex; flex-direction: column; align-items: center; }
    .row { display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-end; }
  </style>
`;

export const Interativo = ({ tamanho, estendido, label, disabled }) => {
  const sizeClass = estendido ? 'kds-fab--extended' : tamanho === 'sm' ? 'kds-fab--sm' : '';
  const disabledAttr = disabled ? 'disabled' : '';
  const content = estendido
    ? `<span class="fab-icon">add</span>${label}`
    : 'add';
  return `${css}
    <div style="padding:48px;display:flex;align-items:center;justify-content:center">
      <button class="kds-fab ${sizeClass}" ${disabledAttr}>${content}</button>
    </div>`;
};
Interativo.args = { tamanho: 'default', estendido: false, label: 'Novo empréstimo', disabled: false };

export const Variantes = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:40px">
    <div>
      <div class="section-label">Tamanhos</div>
      <div class="row">
        <div class="col">
          <button class="kds-fab">add</button>
          <div class="fab-caption">Large (70px)</div>
        </div>
        <div class="col">
          <button class="kds-fab kds-fab--sm">add</button>
          <div class="fab-caption">Small (56px)</div>
        </div>
      </div>
    </div>
    <div>
      <div class="section-label">Extended</div>
      <div class="row">
        <button class="kds-fab kds-fab--extended">
          <span class="fab-icon">add</span>
          Novo empréstimo
        </button>
        <button class="kds-fab kds-fab--extended">
          <span class="fab-icon">upload</span>
          Enviar documento
        </button>
      </div>
    </div>
    <div>
      <div class="section-label">Estados</div>
      <div class="row">
        <div class="col">
          <button class="kds-fab">add</button>
          <div class="fab-caption">Default</div>
        </div>
        <div class="col">
          <button class="kds-fab" disabled>add</button>
          <div class="fab-caption">Disabled</div>
        </div>
      </div>
    </div>
  </div>
`;
Variantes.storyName = 'Variantes';
