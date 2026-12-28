const projects = [
  {
    id: "antrisch",
    title: "ANTRISCH — Ice Heart",
    category: "3D & 2D hybrid short film",
    role: "Everything except audio",
    description: "In this fantasy animation short film, the goal was to create a cohesive short story with expressive human characters. To achieve that alone, I used customized MetaHumans. All 3D elements were rendered in Unreal Engine and composited in DaVinci Resolve with hand-drawn 2D background plates. The 2D VFX elements were created with Blender’s Grease Pencil. From first concept to completion, the project took about six months. It was nominated at BAAF (Best Austrian Animation Festival) 2026.",
    image: "assets/antrisch.webp",
    imageAlt: "Still from ANTRISCH — Ice Heart",
    videoId: "l7s0OjfhBSI",
    credit: "Audio by Tonistudio",
    creditUrl: "https://tonistudio.at/"
  },
  {
    id: "esther",
    title: "Kleine Esther",
    category: "Film project · CGI elements",
    role: "Creating, animating and rendering the puppets; compositing by Sebastian Stöckl",
    description: "For this short film project at FH Salzburg, I recreated a real puppet used in the film as a 3D model. I first photo-scanned the puppet and cleaned its topology in Blender, then reworked the textures in Substance Painter and gave the puppet its hair back. I also assisted on set with camera tracking and HDRI capture for later use. Finally, I animated the scenes in Blender to match the live-action footage.",
    image: "assets/esther.webp",
    imageAlt: "Still from Kleine Esther",
    videoId: "CFPim1UN5pQ"
  },
  {
    id: "gauntlet",
    title: "Gauntlet of Gods",
    category: "Render challenge · Trading card animation",
    role: "Solo project",
    description: "YouTuber Pwnisher launches a render challenge every six months. With thousands of participants, it is one of the biggest of its kind. The theme was to create a card for a trading card game that evolves with every submission. The rules: one month, a locked camera, and a final focus on your character. I created my character with MetaHumans in Unreal Engine. The scene, clothes and 2D animated whip were created in Blender.",
    image: "assets/gauntlet.webp",
    imageAlt: "Still from Gauntlet of Gods",
    videoId: "uUcQToWtlzo",
    credit: "Render challenge by Pwnisher",
    creditUrl: "https://www.youtube.com/@pwnisher"
  }
];

function makeProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  const button = document.createElement("button");
  button.className = "project-card-button";
  button.type = "button";
  button.dataset.projectId = project.id;
  button.setAttribute("aria-label", `View project: ${project.title}`);

  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.imageAlt;
  image.loading = "lazy";

  const content = document.createElement("span");
  content.className = "project-card-content";

  const text = document.createElement("span");
  const title = document.createElement("h3");
  title.textContent = project.title;
  const meta = document.createElement("span");
  meta.className = "project-card-meta";
  meta.textContent = project.category;
  text.append(title, meta);

  const arrow = document.createElement("span");
  arrow.className = "project-card-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  content.append(text, arrow);
  button.append(image, content);
  article.append(button);
  return article;
}

document.querySelectorAll("[data-project-grid]").forEach((grid) => {
  projects.forEach((project) => grid.append(makeProjectCard(project)));
});

const dialog = document.querySelector("[data-project-dialog]");
const dialogMedia = dialog?.querySelector("[data-dialog-media]");
const creditLink = dialog?.querySelector("[data-dialog-credit]");

function showProject(project) {
  if (!dialog || !dialogMedia) return;

  dialog.querySelector("[data-dialog-number]").textContent = `PROJECT 0${projects.indexOf(project) + 1} / 03`;
  dialog.querySelector("[data-dialog-title]").textContent = project.title;
  dialog.querySelector("[data-dialog-role]").textContent = project.role;
  dialog.querySelector("[data-dialog-description]").textContent = project.description;

  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.imageAlt;

  const playButton = document.createElement("button");
  playButton.className = "dialog-play";
  playButton.type = "button";
  playButton.innerHTML = "<span>Watch the film</span><span aria-hidden=\"true\">▶</span>";
  playButton.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${project.videoId}?autoplay=1&rel=0`;
    frame.title = `${project.title} — video`;
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;
    dialogMedia.replaceChildren(frame);
  });
  dialogMedia.replaceChildren(image, playButton);

  if (project.credit && project.creditUrl) {
    creditLink.href = project.creditUrl;
    creditLink.textContent = `${project.credit} ↗`;
    creditLink.hidden = false;
  } else {
    creditLink.hidden = true;
    creditLink.removeAttribute("href");
  }

  dialog.showModal();
}

document.querySelectorAll("[data-project-grid]").forEach((grid) => {
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project-id]");
    if (!button) return;
    const project = projects.find((item) => item.id === button.dataset.projectId);
    if (project) showProject(project);
  });
});

document.querySelector("[data-dialog-close]")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", () => dialogMedia?.replaceChildren());

document.querySelectorAll("[data-video-id]").forEach((button) => {
  button.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.className = "video-frame";
    frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.videoId}?autoplay=1&rel=0`;
    frame.title = button.dataset.videoTitle;
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;
    button.replaceWith(frame);
  });
});
