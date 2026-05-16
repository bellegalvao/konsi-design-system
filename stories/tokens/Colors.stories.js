export default {
  title: 'Tokens/Cores',
  parameters: { controls: { disable: true } },
};

const style = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; }
    .group { margin-bottom: 32px; }
    .group-title {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #5E6772;
      margin-bottom: 12px;
    }
    .swatches { display: flex; flex-wrap: wrap; gap: 12px; }
    .swatch {
      display: flex;
      flex-direction: column;
      gap: 6px;
      width: 120px;
    }
    .swatch__dot {
      width: 120px;
      height: 64px;
      border-radius: 10px;
      border: 1px solid rgba(0,0,0,0.08);
    }
    .swatch__name { font-size: 0.7rem; font-weight: 600; color: #141514; }
    .swatch__hex  { font-size: 0.65rem; color: #5E6772; font-family: monospace; }
    .swatch__token{ font-size: 0.6rem; color: #BDBDBD; font-family: monospace; }
  </style>
`;

const group = (title, swatches) => `
  <div class="group">
    <div class="group-title">${title}</div>
    <div class="swatches">
      ${swatches.map(([name, hex, token]) => `
        <div class="swatch">
          <div class="swatch__dot" style="background:${hex}"></div>
          <div class="swatch__name">${name}</div>
          <div class="swatch__hex">${hex}</div>
          <div class="swatch__token">${token}</div>
        </div>
      `).join('')}
    </div>
  </div>
`;

export const Semanticas = () => `
  ${style}
  <div style="padding:32px">
    ${group('Brand', [
      ['Primary',       '#0A9F82', 'color/brand/primary'],
      ['Primary Light', '#0DC7A2', 'color/brand/primaryLight'],
      ['Primary Vivid', '#0FE2B8', 'color/brand/primaryVivid'],
      ['Primary Bg',    '#F0F6F5', 'color/brand/primaryBg'],
      ['Primary Dark',  '#04513F', 'color/brand/primaryDark'],
      ['Primary Darker','#03261F', 'color/brand/primaryDarker'],
    ])}
    ${group('Texto', [
      ['Primary',   '#141514', 'color/text/primary'],
      ['Secondary', '#5E6772', 'color/text/secondary'],
      ['Subtitle',  '#7C7C7C', 'color/text/subtitle'],
      ['Disabled',  '#BDBDBD', 'color/text/disabled'],
    ])}
    ${group('Background', [
      ['Screen',  '#F5F6F6', 'color/background/screen'],
      ['Surface', '#FFFFFF', 'color/background/surface'],
      ['Card',    '#F0F0F0', 'color/background/card'],
      ['CardAlt', '#E8E8E8', 'color/background/cardAlt'],
    ])}
    ${group('Border', [
      ['Default', '#CECFCD', 'color/border/default'],
      ['Subtle',  '#E8E8E8', 'color/border/subtle'],
    ])}
    ${group('Sistema', [
      ['Error',      '#FF6060', 'sys-error'],
      ['Error Dark', '#E51D1D', 'sys-error-2'],
      ['Error Bg',   '#FFF1F1', 'sys-error-bg'],
      ['Success',    '#1EA853', 'sys-success'],
      ['Success Bg', '#DDFBE7', 'sys-success-bg'],
      ['Warning',    '#F3A42E', 'sys-warning'],
      ['Warning Bg', '#FEF9EC', 'sys-warning-bg'],
    ])}
  </div>
`;
Semanticas.storyName = 'Cores Semânticas';

export const Primitivas = () => `
  ${style}
  <div style="padding:32px">
    ${group('Green Konsi', [
      ['GK 50',  '#ECFDF7', '--gk-50'],
      ['GK 100', '#F0F6F5', '--gk-100'],
      ['GK 200', '#A9F1D8', '--gk-200'],
      ['GK 300', '#0FE2B8', '--gk-300'],
      ['GK 400', '#0DC7A2', '--gk-400'],
      ['GK 500', '#0A9F82', '--gk-500'],
      ['GK 600', '#077563', '--gk-600'],
      ['GK 700', '#095C4F', '--gk-700'],
      ['GK 800', '#04513F', '--gk-800'],
      ['GK 900', '#03261F', '--gk-900'],
    ])}
    ${group('Gray', [
      ['G 50',  '#FBFBFB', '--g-50'],
      ['G 200', '#CECFCD', '--g-200'],
      ['G 500', '#616161', '--g-500'],
      ['G 800', '#373936', '--g-800'],
      ['G 950', '#141514', '--g-950'],
    ])}
    ${group('Blue Gray', [
      ['BG 50',  '#F5F6F6', '--bg-50'],
      ['BG 300', '#A9B0B7', '--bg-300'],
      ['BG 500', '#5E6772', '--bg-500'],
      ['BG 800', '#40444A', '--bg-800'],
      ['BG 950', '#232529', '--bg-950'],
    ])}
  </div>
`;
Primitivas.storyName = 'Paleta Primitiva';
