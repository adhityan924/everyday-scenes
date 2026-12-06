const practiceDeployments = {
  'http://127.0.0.1:8000': '50f1b0f0-e578-481e-aced-337a55fabb00',
  'https://adhityan924.github.io': '982d8468-9505-4757-97eb-61248e139c07',
};

export const practiceDeploymentId = practiceDeployments[globalThis.location?.origin] ?? '';
export const practiceCallLimitSeconds = 180;
