export type PortraitSeed = {
  requestId: string;
  designation: string;
  fantasyName: string;
  visualFingerprint: string;
  prompt: string;
  consent: true;
  status: "ready" | "official";
  portrait?: string;
};

const officialTravelerPortraits: Record<string, string> = {
  huskberry: "/characters/huskberry-dialogue-v1.png",
  pinelilly: "/characters/pine-lilly-dialogue-v2.png",
  snoworchid: "/characters/snow-orchid-dialogue-v2.png",
};

function normalizedCharacterName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function officialTravelerPortrait(name: string) {
  return officialTravelerPortraits[normalizedCharacterName(name)];
}

export function createPortraitSeed(profile: {
  designation: string;
  fantasyName: string;
  visualFingerprint: string;
  portraitBrief: string;
  futureStories: boolean;
}): PortraitSeed | null {
  if (!profile.futureStories) return null;
  const portrait = officialTravelerPortrait(profile.fantasyName);
  return {
    requestId: `PORTRAIT-${profile.visualFingerprint}`,
    designation: profile.designation,
    fantasyName: profile.fantasyName || profile.designation,
    visualFingerprint: profile.visualFingerprint,
    prompt: profile.portraitBrief,
    consent: true,
    status: portrait ? "official" : "ready",
    ...(portrait ? { portrait } : {}),
  };
}

