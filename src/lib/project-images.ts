export type ProjectScreenshot = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

function screenshot(project: string, file: string, width: number, height: number, caption: string, alt: string): ProjectScreenshot {
  return { src: `/assets/images/projects/${project}/${file}.webp`, width, height, caption, alt };
}

export const projectImages = {
  horizon: {
    image: screenshot('horizon', 'dashboard', 2428, 1307, 'Horizon control-plane dashboard', 'Dashboard with connected hardware, deployments, and available compute'),
    screenshots: [
      screenshot('horizon', 'worker-management', 2428, 1151, 'Worker management', 'Connected hardware inventory with CPU, memory, and a worker terminal'),
      screenshot('horizon', 'model-catalog', 2428, 1307, 'Model catalog', 'Model registration form and catalog with runtime and memory requirements'),
      screenshot('horizon', 'deployment', 2428, 1307, 'Model deployment', 'Running Qwen deployment with runtime details and an inference response'),
      screenshot('horizon', 'inference-playground', 2428, 1307, 'Inference playground', 'Sentiment model deployment with an example prompt and classification response'),
      screenshot('horizon', 'inference-operations', 2428, 1307, 'Inference operations', 'Inference request form next to live capacity and token usage panels'),
      screenshot('horizon', 'compute-credits', 2428, 1307, 'Mock compute marketplace', 'Mock compute credits and hardware availability controls'),
    ],
  },
  threattrace: {
    image: screenshot('threattrace', 'dashboard', 2589, 2027, 'ThreatTrace investigation workspace', 'Workspace overview with risk summaries, recent investigations, and mailbox connection controls'),
    screenshots: [
      screenshot('threattrace', 'investigation', 2574, 1950, 'Investigation report', 'Risk verdict, evidence map, and email authentication results'),
      screenshot('threattrace', 'mail-route', 2380, 1455, 'Mail-route analysis', 'Mail-route intelligence panel with a map and relay hop list'),
      screenshot('threattrace', 'attachment-analysis', 2380, 998, 'Attachment analysis', 'Attachment inspection results from VirusTotal, ClamAV, and YARA'),
      screenshot('threattrace', 'browser-extension', 1103, 683, 'Browser extension', 'ThreatTrace browser side panel with an Analyze this email button'),
    ],
  },
  glycotwin: {
    image: screenshot('glycotwin', 'clinician-workspace', 2880, 1501, 'GlycoTwin clinician workspace entry', 'Clinician entry page with controls to enter the workspace or create an account'),
    screenshots: [
      screenshot('glycotwin', 'android-home', 716, 1600, 'Android patient home', 'Patient app home screen with device sync, recent records, and care team controls'),
      screenshot('glycotwin', 'care-team', 1080, 2400, 'Care team invitations', 'Patient app care team screen showing accepted and declined clinician invitations'),
      screenshot('glycotwin', 'android-welcome', 1080, 2400, 'Android welcome screen', 'GlycoTwin patient app welcome screen with buttons to get started or sign in'),
    ],
  },
};
