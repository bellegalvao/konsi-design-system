export default {
  title: 'Componentes/Card',
  parameters: { controls: { disable: true }, backgrounds: { default: 'screen' } },
};

const css = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .kds-card {
      background: #fff; border-radius: 10px;
      padding: 12px 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);
      font-family: 'Inter', sans-serif;
    }
    .kds-chip {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 0 10px; height: 26px; border-radius: 100px;
      font-family: 'Inter', sans-serif; font-size: 0.75rem; font-weight: 500;
    }
    .kds-chip__dot { width: 7px; height: 7px; border-radius: 50%; }
    .kds-chip--status-success { background: #DDFBE7; color: #1EA853; }
    .kds-chip--status-success .kds-chip__dot { background: #1EA853; }
    .kds-chip--status-warning { background: #FEF9EC; color: #F3A42E; }
    .kds-chip--status-warning .kds-chip__dot { background: #F3A42E; }

    .kds-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 10px 20px; border-radius: 30px; font-family: 'Inter', sans-serif;
      font-size: 0.8rem; font-weight: 600; cursor: pointer;
      border: 2px solid transparent; transition: all 0.2s;
    }
    .kds-btn--primary   { background: #0A9F82; color: #fff; border-color: #0A9F82; }
    .kds-btn--secondary { background: transparent; color: #0A9F82; border-color: #0A9F82; }

    .section-label {
      font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.08em; color: #5E6772; margin-bottom: 16px;
    }
    .divider { height: 1px; background: #E8E8E8; margin: 12px 0; }
    .text-label { font-size: 0.7rem; color: #5E6772; font-weight: 500; }
    .text-value { font-size: 1rem; font-weight: 700; color: #141514; }
    .text-caption { font-size: 0.75rem; color: #7C7C7C; }
    .text-title { font-size: 1rem; font-weight: 600; color: #141514; }
    .text-sub { font-size: 0.875rem; color: #5E6772; }
  </style>
`;

export const Exemplos = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:32px;max-width:680px">

    <div>
      <div class="section-label">Card de Empréstimo</div>
      <div class="kds-card" style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="text-title">Consignado Público</span>
          <span class="kds-chip kds-chip--status-success"><span class="kds-chip__dot"></span>Aprovado</span>
        </div>
        <div class="divider"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
          <div><div class="text-label">Valor</div><div class="text-value">R$ 5.000</div></div>
          <div><div class="text-label">Parcelas</div><div class="text-value">48x</div></div>
          <div><div class="text-label">Taxa</div><div class="text-value">1,80%</div></div>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">Card de Contrato</div>
      <div class="kds-card" style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="text-title">Contrato #2024-001</div>
            <div class="text-caption" style="margin-top:2px">Banco do Brasil · INSS</div>
          </div>
          <span class="kds-chip kds-chip--status-warning"><span class="kds-chip__dot"></span>Pendente</span>
        </div>
        <div class="divider"></div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div><div class="text-label">Saldo devedor</div><div class="text-value">R$ 12.340,50</div></div>
          <div style="display:flex;gap:8px">
            <button class="kds-btn kds-btn--secondary">Ver</button>
            <button class="kds-btn kds-btn--primary">Refinar</button>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">Card Informativo</div>
      <div class="kds-card" style="background:#F0F6F5;box-shadow:none;border:1px solid #A9F1D8">
        <div style="display:flex;gap:12px;align-items:flex-start">
          <div style="width:36px;height:36px;border-radius:50%;background:#0A9F82;display:flex;align-items:center;justify-content:center;flex-shrink:0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
          </div>
          <div>
            <div class="text-title" style="color:#095C4F">Margem disponível</div>
            <div class="text-sub" style="margin-top:4px;color:#077563">Você tem R$ 890,00 de margem disponível para novos empréstimos consignados.</div>
          </div>
        </div>
      </div>
    </div>

  </div>
`;
Exemplos.storyName = 'Exemplos';
