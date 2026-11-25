/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { JsonFormatter } from './pages/JsonFormatter';
import { JsonCommonErrors } from './pages/JsonCommonErrors';
import { JsonMustBeStr } from './pages/JsonMustBeStr';
import { JsonTrailingComma } from './pages/JsonTrailingComma';
import { RegexTester } from './pages/RegexTester';
import { RegexCheatSheet } from './pages/RegexCheatSheet';
import { RegexInvalidExpression } from './pages/RegexInvalidExpression';
import { CronBuilder } from './pages/CronBuilder';
import { CronSyntaxExplained } from './pages/CronSyntaxExplained';
import { CronEveryFiveMinutes } from './pages/CronEveryFiveMinutes';
import { ContrastChecker } from './pages/ContrastChecker';
import { ContrastAaVsAaa } from './pages/ContrastAaVsAaa';
import { ContrastRatioFormula } from './pages/ContrastRatioFormula';
import { ContrastFailedFix } from './pages/ContrastFailedFix';
import { ApiTester } from './pages/ApiTester';
import { ApiTesterCors } from './pages/ApiTesterCors';
import { EnvToYaml } from './pages/EnvToYaml';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { Guides } from './pages/Guides';
import { CronNotRunning } from './pages/CronNotRunning';
import { KubernetesSecretVsConfigmap } from './pages/KubernetesSecretVsConfigmap';
import { DockerComposeEnvFileVsEnvironment } from './pages/DockerComposeEnvFileVsEnvironment';
import { NotFound } from './pages/NotFound';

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
