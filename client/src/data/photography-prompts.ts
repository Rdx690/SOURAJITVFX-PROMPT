type PromptKind = "Image" | "Video";
type PhotographyPrompt = {
  id: string;
  title: string;
  prompt: string;
  kind: PromptKind;
  category: string;
  image: string;
  model: string;
};

type Code = [string, string];
type Group = [string, Code[]];

const groups: Group[] = [
  ["Color grading", [
    ["/colorgrade cinematic", "Warm-cool teal and orange cinematic film grade."],
    ["/colorgrade HDR", "High dynamic range with punchy contrast and saturation."],
    ["/colorgrade moody dark", "Deep shadows, desaturated tones, dramatic mood."],
    ["/colorgrade pastel", "Soft, light, low-contrast pastel palette."],
    ["/colorgrade vintage film", "Faded highlights, warm grain, retro film conversion."],
    ["/colorgrade black and white", "Monochrome, high-contrast black-and-white treatment."],
    ["/colorgrade golden hour", "Warm golden-orange tones with a soft glow."],
    ["/colorgrade teal orange", "Classic blockbuster teal-orange split tone."],
    ["/colorgrade neon cyberpunk", "Vivid neon pinks and blues with high saturation."],
    ["/colorgrade muted earth tones", "Desaturated browns and greens in a natural palette."],
    ["/colorgrade high contrast", "Deep blacks and bright whites."],
    ["/colorgrade low contrast film", "Flat, soft tonal range with a filmic feel."],
  ]],
  ["HDR & dynamic range", [
    ["/HDR look", "Balanced shadows and highlights with rich detail."],
    ["/HDR soft blend", "Subtle HDR merge; keep it natural and not over-processed."],
    ["/HDR dramatic sky", "Enhanced sky detail and cloud contrast."],
    ["/HDR architectural", "Crisp HDR for buildings and interiors; avoid halos."],
    ["/HDR landscape", "Wide dynamic range for nature and landscape scenes."],
    ["/exposure bracket +1/-1", "Simulated exposure bracketing for an HDR merge."],
    ["/tone-mapped realistic", "Natural tone mapping that avoids artificial HDR artifacts."],
  ]],
  ["Composition", [
    ["/composition rule of thirds", "Place the subject at a thirds-grid intersection."],
    ["/composition leading lines", "Use lines to guide the eye toward the subject."],
    ["/composition character focus", "Give the subject emphasis with a sharp, simple background."],
    ["/composition centered symmetry", "Perfectly centered, symmetrical framing."],
    ["/composition negative space", "Leave large empty areas to emphasize the subject."],
    ["/composition golden ratio", "Use spiral or Fibonacci-based balanced framing."],
    ["/composition close-up", "Tight crop on a face or upper body."],
    ["/composition wide establishing", "Show the full environment in a wide shot."],
    ["/composition rule of odds", "Use an odd number of subjects for visual balance."],
    ["/composition framing within frame", "Frame the subject through a doorway, window, or arch."],
    ["/composition low angle hero", "Place the camera below the subject for a powerful, heroic feel."],
    ["/composition top-down flatlay", "Use an overhead 90-degree flat-lay composition."],
    ["/composition diagonal dynamic", "Use diagonal lines to create energy and movement."],
  ]],
  ["Camera angle & perspective", [
    ["/angle eye-level", "Neutral, natural human eye-level perspective."],
    ["/angle low angle", "Shoot from below looking up to create dramatic scale."],
    ["/angle high angle", "Shoot from above looking down at the subject."],
    ["/angle birds-eye view", "Use a direct overhead, top-down perspective."],
    ["/angle worms-eye view", "Use an extreme low angle from the ground looking up."],
    ["/angle dutch tilt", "Tilt the horizon to convey tension or unease."],
    ["/angle over-the-shoulder", "Shoot from behind a subject's shoulder."],
    ["/angle macro close-up", "Use an extreme close-up to reveal fine details and texture."],
    ["/angle wide-angle", "Add a slightly fisheye, wide-lens perspective distortion."],
  ]],
  ["Lighting style", [
    ["/lighting soft diffused", "Use even, gentle light with minimal harsh shadows."],
    ["/lighting hard directional", "Create strong single-source light and defined shadows."],
    ["/lighting rembrandt", "Use classic portrait light with a triangle of light on the cheek."],
    ["/lighting backlit rim", "Light from behind to create a glowing edge around the subject."],
    ["/lighting silhouette", "Place the subject in shadow against a brighter background."],
    ["/lighting golden hour glow", "Use warm low-angle sunlight with soft shadows."],
    ["/lighting blue hour", "Use cool twilight ambient light."],
    ["/lighting studio softbox", "Create clean, controlled studio lighting."],
    ["/lighting neon glow", "Use colored neon light sources on the subject."],
    ["/lighting candlelight", "Use a warm, flickering, low-key light source."],
    ["/lighting dramatic chiaroscuro", "Create extreme contrast between light and dark."],
    ["/lighting overcast soft", "Use flat, diffused daylight without harsh shadows."],
    ["/lighting double exposure", "Overlay layered light sources for an artistic lighting effect."],
  ]],
  ["Lens & camera settings", [
    ["/lens 35mm", "Natural wide-normal field of view."],
    ["/lens 50mm portrait", "Standard portrait lens with natural compression."],
    ["/lens 85mm bokeh", "Telephoto portrait lens with creamy background blur."],
    ["/lens wide 24mm", "Wide field of view that includes environmental context."],
    ["/lens macro", "Focus extremely close to reveal fine texture detail."],
    ["/aperture f1.4 shallow", "Use very shallow depth of field and strong bokeh."],
    ["/aperture f8 sharp", "Use deep focus so the full scene stays sharp."],
    ["/shutter motion blur", "Use a long exposure to create streaks of movement."],
    ["/shutter freeze action", "Use a fast shutter to freeze motion crisply."],
    ["/ISO grain film", "Add visible grain for a gritty analog texture."],
  ]],
  ["Mood & atmosphere", [
    ["/mood cinematic drama", "Create a tense, story-driven film-still atmosphere."],
    ["/mood dreamy ethereal", "Use a soft, hazy, otherworldly feeling."],
    ["/mood dark moody", "Create a low-key, mysterious, shadow-heavy mood."],
    ["/mood bright cheerful", "Use a high-key, energetic, vibrant mood."],
    ["/mood melancholic", "Convey somber, quiet emotional stillness."],
    ["/mood nostalgic", "Use a warm, faded, memory-like quality."],
    ["/mood epic grandeur", "Create vast scale and an awe-inspiring atmosphere."],
    ["/mood cozy intimate", "Create a warm, close, comfortable feeling."],
    ["/atmosphere foggy mist", "Add soft fog or haze that reduces background clarity."],
    ["/atmosphere rain reflections", "Show wet surfaces with reflective light."],
    ["/atmosphere dust particles", "Add floating dust and visible light rays."],
  ]],
  ["Background & environment", [
    ["/background blurred bokeh", "Use a softly blurred, out-of-focus background."],
    ["/background urban street", "Place the scene among streets, buildings, and signage."],
    ["/background studio plain", "Use a clean, seamless, solid studio backdrop."],
    ["/background nature forest", "Set the scene in a natural outdoor environment with trees and greenery."],
    ["/background minimal white", "Use a pure white, minimalist product backdrop."],
    ["/background minimal", "Keep the setting clean with few elements and lots of open space."],
    ["/background gradient", "Use a smooth color-gradient backdrop."],
    ["/background industrial", "Use a concrete, metal, warehouse aesthetic."],
    ["/background luxury interior", "Set the scene in an elegant, high-end interior."],
  ]],
  ["Texture, detail & realism", [
    ["/texture ultra detailed skin", "Show realistic skin pores and natural imperfections."],
    ["/texture fabric close-up", "Reveal the weave and fibers in clothing."],
    ["/detail hyperrealistic", "Aim for extreme photographic realism and sharp micro-detail."],
    ["/detail 8k resolution", "Create crisp fine detail at an ultra-high-resolution look."],
    ["/texture film grain fine", "Add a subtle analog grain overlay."],
    ["/texture water droplets", "Show fine condensation and water-droplet detail."],
    ["/render photorealistic", "Aim for an image that looks indistinguishable from a real photograph."],
  ]],
  ["Time of day & weather", [
    ["/time golden hour", "Set the scene just after sunrise or before sunset with warm light."],
    ["/time blue hour", "Set the scene just before sunrise or after sunset with cool light."],
    ["/time midday harsh", "Use high sun, strong shadows, and bright light."],
    ["/time night city lights", "Use a dark sky and artificial city light sources."],
    ["/weather stormy clouds", "Add dramatic, dark, moody clouds."],
    ["/weather clear sunny", "Use a bright blue sky and crisp, clean light."],
    ["/weather snow winter", "Use cold tones and a snow-covered environment."],
    ["/weather rain wet street", "Show reflective wet surfaces under overcast rain."],
  ]],
  ["Style & aesthetic", [
    ["/style editorial fashion", "Use a high-fashion magazine-editorial look."],
    ["/style street photography", "Capture candid urban life in a natural, unposed photojournalistic style."],
    ["/style product commercial", "Create a clean, polished, advertisement-ready product image."],
    ["/style documentary candid", "Keep the moment raw, candid, and documentary in feel."],
    ["/style fine art portrait", "Create a painterly, artistic, gallery-style portrait."],
    ["/style minimalist", "Use simple, clean composition with few elements and generous space."],
    ["/style retro 80s", "Use a vibrant, VHS-inspired retro aesthetic."],
    ["/style polaroid instant", "Apply an instant-film look with soft, faded edges."],
    ["/style anime cinematic", "Create a stylized, illustrative, cinematic anime-inspired image."],
    ["/style luxury brand", "Use a premium, elegant, high-end commercial feel."],
  ]],
];

export const photographyPrompts: PhotographyPrompt[] = groups.flatMap(([group, codes]) =>
  codes.map(([code, description], index) => ({
    id: `photo-code-${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index}`,
    title: code,
    prompt: `ChatGPT Image prompt: Create or edit an image using this photography direction: ${description} Keep the main subject and scene from my request, apply this direction naturally, and avoid adding text unless I ask for it. (Reference tag: ${code.replace(/^\//, "")})`,
    kind: "Image" as const,
    category: group,
    image: "",
    model: "ChatGPT",
  })),
);
