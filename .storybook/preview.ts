import type { Preview } from '@storybook/nextjs'
import '../app/globals.css'; //para leer tailwibd 

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;