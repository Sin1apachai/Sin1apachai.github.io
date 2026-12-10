import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './app/App';
export { headHtml } from './app/metadata';
export { stories } from './content/stories';
export { absoluteUrl, localPath, storyPath } from './utils/routes';
export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
}
