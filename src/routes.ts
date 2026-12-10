import {type RouteConfig, index, route} from '@react-router/dev/routes';

export default [index('routes/home.en.tsx'), route('de', 'routes/home.de.tsx')] satisfies RouteConfig;
