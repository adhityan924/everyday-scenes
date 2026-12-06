const practiceDeployments = {
  'http://127.0.0.1:8000': '50f1b0f0-e578-481e-aced-337a55fabb00',
};

export const practiceDeploymentId = practiceDeployments[globalThis.location?.origin] ?? '';
export const practiceCallLimitSeconds = 180;
