/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { lazy } from 'react';

export const routeLoaders = {
  '/json-formatter': () => import('./pages/JsonFormatter'),
  '/json-formatter/common-errors': () => import('./pages/JsonCommonErrors'),
  '/json-formatter/json-object-must-be-str': () => import('./pages/JsonMustBeStr'),
  '/json-formatter/trailing-comma-not-allowed': () => import('./pages/JsonTrailingComma'),
  '/regex-tester': () => import('./pages/RegexTester'),
  '/regex-tester/cheat-sheet': () => import('./pages/RegexCheatSheet'),
  '/regex-tester/invalid-regular-expression': () => import('./pages/RegexInvalidExpression'),
  '/cron-builder': () => import('./pages/CronBuilder'),
  '/cron-builder/syntax-explained': () => import('./pages/CronSyntaxExplained'),
  '/cron-builder/every-5-minutes': () => import('./pages/CronEveryFiveMinutes'),
  '/cron-builder/cron-job-not-running': () => import('./pages/CronNotRunning'),
  '/contrast-checker': () => import('./pages/ContrastChecker'),
  '/contrast-checker/aa-vs-aaa': () => import('./pages/ContrastAaVsAaa'),
  '/contrast-checker/wcag-contrast-ratio-formula': () => import('./pages/ContrastRatioFormula'),
  '/contrast-checker/failed-contrast-fix': () => import('./pages/ContrastFailedFix'),
  '/api-tester': () => import('./pages/ApiTester'),
  '/api-tester/what-is-cors': () => import('./pages/ApiTesterCors'),
  '/env-to-yaml': () => import('./pages/EnvToYaml'),
  '/env-to-yaml/secret-vs-configmap': () => import('./pages/KubernetesSecretVsConfigmap'),
  '/env-to-yaml/docker-compose-env-file-vs-environment': () => import('./pages/DockerComposeEnvFileVsEnvironment'),
  '/guides': () => import('./pages/Guides'),
  '/about': () => import('./pages/About'),
  '/contact': () => import('./pages/Contact'),
  '/privacy-policy': () => import('./pages/PrivacyPolicy'),
  '/terms': () => import('./pages/TermsOfService'),
  '*': () => import('./pages/NotFound'),
};

export async function preloadRoute(pathname: string): Promise<void> {
  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (normalizedPath === '/') return;

  const loader = routeLoaders[normalizedPath as keyof typeof routeLoaders] ?? routeLoaders['*'];
  await loader();
}

const JsonFormatter = lazy(() => routeLoaders['/json-formatter']().then(module => ({ default: module.JsonFormatter })));
const JsonCommonErrors = lazy(() => routeLoaders['/json-formatter/common-errors']().then(module => ({ default: module.JsonCommonErrors })));
const JsonMustBeStr = lazy(() => routeLoaders['/json-formatter/json-object-must-be-str']().then(module => ({ default: module.JsonMustBeStr })));
const JsonTrailingComma = lazy(() => routeLoaders['/json-formatter/trailing-comma-not-allowed']().then(module => ({ default: module.JsonTrailingComma })));
const RegexTester = lazy(() => routeLoaders['/regex-tester']().then(module => ({ default: module.RegexTester })));
const RegexCheatSheet = lazy(() => routeLoaders['/regex-tester/cheat-sheet']().then(module => ({ default: module.RegexCheatSheet })));
const RegexInvalidExpression = lazy(() => routeLoaders['/regex-tester/invalid-regular-expression']().then(module => ({ default: module.RegexInvalidExpression })));
const CronBuilder = lazy(() => routeLoaders['/cron-builder']().then(module => ({ default: module.CronBuilder })));
const CronSyntaxExplained = lazy(() => routeLoaders['/cron-builder/syntax-explained']().then(module => ({ default: module.CronSyntaxExplained })));
const CronEveryFiveMinutes = lazy(() => routeLoaders['/cron-builder/every-5-minutes']().then(module => ({ default: module.CronEveryFiveMinutes })));
const CronNotRunning = lazy(() => routeLoaders['/cron-builder/cron-job-not-running']().then(module => ({ default: module.CronNotRunning })));
const ContrastChecker = lazy(() => routeLoaders['/contrast-checker']().then(module => ({ default: module.ContrastChecker })));
const ContrastAaVsAaa = lazy(() => routeLoaders['/contrast-checker/aa-vs-aaa']().then(module => ({ default: module.ContrastAaVsAaa })));
const ContrastRatioFormula = lazy(() => routeLoaders['/contrast-checker/wcag-contrast-ratio-formula']().then(module => ({ default: module.ContrastRatioFormula })));
const ContrastFailedFix = lazy(() => routeLoaders['/contrast-checker/failed-contrast-fix']().then(module => ({ default: module.ContrastFailedFix })));
const ApiTester = lazy(() => routeLoaders['/api-tester']().then(module => ({ default: module.ApiTester })));
const ApiTesterCors = lazy(() => routeLoaders['/api-tester/what-is-cors']().then(module => ({ default: module.ApiTesterCors })));
const EnvToYaml = lazy(() => routeLoaders['/env-to-yaml']().then(module => ({ default: module.EnvToYaml })));
const KubernetesSecretVsConfigmap = lazy(() => routeLoaders['/env-to-yaml/secret-vs-configmap']().then(module => ({ default: module.KubernetesSecretVsConfigmap })));
const DockerComposeEnvFileVsEnvironment = lazy(() => routeLoaders['/env-to-yaml/docker-compose-env-file-vs-environment']().then(module => ({ default: module.DockerComposeEnvFileVsEnvironment })));
const About = lazy(() => routeLoaders['/about']().then(module => ({ default: module.About })));
const Contact = lazy(() => routeLoaders['/contact']().then(module => ({ default: module.Contact })));
const PrivacyPolicy = lazy(() => routeLoaders['/privacy-policy']().then(module => ({ default: module.PrivacyPolicy })));
const TermsOfService = lazy(() => routeLoaders['/terms']().then(module => ({ default: module.TermsOfService })));
const Guides = lazy(() => routeLoaders['/guides']().then(module => ({ default: module.Guides })));
const NotFound = lazy(() => routeLoaders['*']().then(module => ({ default: module.NotFound })));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="json-formatter" element={<JsonFormatter />} />
          <Route path="json-formatter/common-errors" element={<JsonCommonErrors />} />
          <Route path="json-formatter/json-object-must-be-str" element={<JsonMustBeStr />} />
          <Route path="json-formatter/trailing-comma-not-allowed" element={<JsonTrailingComma />} />
          <Route path="regex-tester" element={<RegexTester />} />
          <Route path="regex-tester/cheat-sheet" element={<RegexCheatSheet />} />
          <Route path="regex-tester/invalid-regular-expression" element={<RegexInvalidExpression />} />
          <Route path="cron-builder" element={<CronBuilder />} />
          <Route path="cron-builder/syntax-explained" element={<CronSyntaxExplained />} />
          <Route path="cron-builder/every-5-minutes" element={<CronEveryFiveMinutes />} />
          <Route path="cron-builder/cron-job-not-running" element={<CronNotRunning />} />
          <Route path="contrast-checker" element={<ContrastChecker />} />
          <Route path="contrast-checker/aa-vs-aaa" element={<ContrastAaVsAaa />} />
          <Route path="contrast-checker/wcag-contrast-ratio-formula" element={<ContrastRatioFormula />} />
          <Route path="contrast-checker/failed-contrast-fix" element={<ContrastFailedFix />} />
          <Route path="api-tester" element={<ApiTester />} />
          <Route path="api-tester/what-is-cors" element={<ApiTesterCors />} />
          <Route path="env-to-yaml" element={<EnvToYaml />} />
          <Route path="env-to-yaml/secret-vs-configmap" element={<KubernetesSecretVsConfigmap />} />
          <Route path="env-to-yaml/docker-compose-env-file-vs-environment" element={<DockerComposeEnvFileVsEnvironment />} />
          <Route path="guides" element={<Guides />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfService />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
