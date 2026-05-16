/** @type {import('@storybook/html').Preview} */
const preview = {
  parameters: {
    backgrounds: {
      default: 'screen',
      values: [
        { name: 'screen', value: '#F5F6F6' },
        { name: 'white', value: '#FFFFFF' },
        { name: 'dark', value: '#04513F' },
      ],
    },
    controls: { matchers: { color: /(color|background)$/i } },
  },
};

export default preview;
