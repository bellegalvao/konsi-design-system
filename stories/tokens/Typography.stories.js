export default {
  title: 'Tokens/Tipografia',
  parameters: { controls: { disable: true }, backgrounds: { default: 'white' } },
};

const style = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; background: #fff; }
    .row {
      display: grid;
      grid-template-columns: 160px 1fr;
      align-items: baseline;
      padding: 20px 0;
      border-bottom: 1px solid #E8E8E8;
      gap: 24px;
    }
    .row:last-child { border-bottom: none; }
    .meta { display: flex; flex-direction: column; gap: 4px; }
    .meta__name  { font-size: 0.7rem; font-weight: 600; color: #5E6772; text-transform: uppercase; letter-spacing: 0.06em; }
    .meta__spec  { font-size: 0.65rem; color: #BDBDBD; font-family: monospace; }
    .sample { color: #141514; }
  </style>
`;

export const Escala = () => `
  ${style}
  <div style="padding: 32px; max-width: 760px">
    <div class="row">
      <div class="meta">
        <div class="meta__name">Display</div>
        <div class="meta__spec">32px · Bold 700</div>
      </div>
      <div class="sample" style="font-size:32px;font-weight:700;line-height:1.2">Konsi Design System</div>
    </div>
    <div class="row">
      <div class="meta">
        <div class="meta__name">Heading 1</div>
        <div class="meta__spec">24px · SemiBold 600</div>
      </div>
      <div class="sample" style="font-size:24px;font-weight:600;line-height:1.3">Solicite seu empréstimo</div>
    </div>
    <div class="row">
      <div class="meta">
        <div class="meta__name">Heading 2</div>
        <div class="meta__spec">20px · SemiBold 600</div>
      </div>
      <div class="sample" style="font-size:20px;font-weight:600;line-height:1.4">Margem disponível</div>
    </div>
    <div class="row">
      <div class="meta">
        <div class="meta__name">Heading 3</div>
        <div class="meta__spec">18px · Medium 500</div>
      </div>
      <div class="sample" style="font-size:18px;font-weight:500;line-height:1.4">Simulação de crédito</div>
    </div>
    <div class="row">
      <div class="meta">
        <div class="meta__name">Body</div>
        <div class="meta__spec">16px · Regular 400</div>
      </div>
      <div class="sample" style="font-size:16px;font-weight:400;line-height:1.6">O empréstimo consignado é descontado diretamente na folha de pagamento, com taxas reduzidas e aprovação facilitada.</div>
    </div>
    <div class="row">
      <div class="meta">
        <div class="meta__name">Body Small</div>
        <div class="meta__spec">14px · Regular 400</div>
      </div>
      <div class="sample" style="font-size:14px;font-weight:400;line-height:1.6;color:#5E6772">Taxa a partir de 1,80% ao mês. Sujeito à análise de crédito.</div>
    </div>
    <div class="row">
      <div class="meta">
        <div class="meta__name">Caption</div>
        <div class="meta__spec">12px · Regular 400</div>
      </div>
      <div class="sample" style="font-size:12px;font-weight:400;line-height:1.5;color:#7C7C7C">Atualizado em maio de 2026</div>
    </div>
    <div class="row">
      <div class="meta">
        <div class="meta__name">Label</div>
        <div class="meta__spec">12px · SemiBold 600 · Uppercase</div>
      </div>
      <div class="sample" style="font-size:12px;font-weight:600;line-height:1.5;letter-spacing:0.08em;text-transform:uppercase;color:#5E6772">Valor solicitado</div>
    </div>
  </div>
`;
Escala.storyName = 'Escala Tipográfica';

export const Pesos = () => `
  ${style}
  <div style="padding: 32px">
    ${[
      ['Light 300',   300],
      ['Regular 400', 400],
      ['Medium 500',  500],
      ['SemiBold 600',600],
      ['Bold 700',    700],
    ].map(([name, w]) => `
      <div class="row">
        <div class="meta">
          <div class="meta__name">${name}</div>
          <div class="meta__spec">font-weight: ${w}</div>
        </div>
        <div class="sample" style="font-size:20px;font-weight:${w}">Konsi — Crédito inteligente</div>
      </div>
    `).join('')}
  </div>
`;
Pesos.storyName = 'Pesos (Weights)';
