/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { lazy } from 'react';

const JsonFormatter = lazy(() => import('./pages/JsonFormatter').then(module => ({ default: module.JsonFormatter })));
const JsonCommonErrors = lazy(() => import('./pages/JsonCommonErrors').then(module => ({ default: module.JsonCommonErrors })));
const JsonMustBeStr = lazy(() => import('./pages/JsonMustBeStr').then(module => ({ default: module.JsonMustBeStr })));
const JsonTrailingComma = lazy(() => import('./pages/JsonTrailingComma').then(module => ({ default: module.JsonTrailingComma })));
const RegexTester = lazy(() => import('./pages/RegexTester').then(module => ({ default: module.RegexTester })));
const RegexCheatSheet = lazy(() => import('./pages/RegexCheatSheet').then(module => ({ default: module.RegexCheatSheet })));
const RegexInvalidExpression = lazy(() => import('./pages/RegexInvalidExpression').then(module => ({ default: module.RegexInvalidExpression })));
const CronBuilder = lazy(() => import('./pages/CronBuilder').then(module => ({ default: module.CronBuilder })));
const CronSyntaxExplained = lazy(() => import('./pages/CronSyntaxExplained').then(module => ({ default: module.CronSyntaxExplained })));
const CronEveryFiveMinutes = lazy(() => import('./pages/CronEveryFiveMinutes').then(module => ({ default: module.CronEveryFiveMinutes })));
const ContrastChecker = lazy(() => import('./pages/ContrastChecker').then(module => ({ default: module.ContrastChecker })));
const ContrastAaVsAaa = lazy(() => import('./pages/ContrastAaVsAaa').then(module => ({ default: module.ContrastAaVsAaa })));
const ContrastRatioFormula = lazy(() => import('./pages/ContrastRatioFormula').then(module => ({ default: module.ContrastRatioFormula })));
const ContrastFailedFix = lazy(() => import('./pages/ContrastFailedFix').then(module => ({ default: module.ContrastFailedFix })));
const ApiTester = lazy(() => import('./pages/ApiTester').then(module => ({ default: module.ApiTester })));
const ApiTesterCors = lazy(() => import('./pages/ApiTesterCors').then(module => ({ default: module.ApiTesterCors })));
const EnvToYaml = lazy(() => import('./pages/EnvToYaml').then(module => ({ default: module.EnvToYaml })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(module => ({ default: module.PrivacyPolicy })));
const TermsOfService = lazy(() => import('./pages/TermsOfService').then(module => ({ default: module.TermsOfService })));
const Guides = lazy(() => import('./pages/Guides').then(module => ({ default: module.Guides })));
const CronNotRunning = lazy(() => import('./pages/CronNotRunning').then(module => ({ default: module.CronNotRunning })));
const KubernetesSecretVsConfigmap = lazy(() => import('./pages/KubernetesSecretVsConfigmap').then(module => ({ default: module.KubernetesSecretVsConfigmap })));
const DockerComposeEnvFileVsEnvironment = lazy(() => import('./pages/DockerComposeEnvFileVsEnvironment').then(module => ({ default: module.DockerComposeEnvFileVsEnvironment })));
const NotFound = lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));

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
