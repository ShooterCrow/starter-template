const pageType = document.body.dataset.layout;
let includeFinished = false;

const loader = async (id, file) => {
  try {
    const response = await fetch(file);
    if (!response.ok)
      throw new Error("Network response was not ok: " + response.statusText);
    const content = await response.text();
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = content;
    } else {
      console.warn(`Element with id ${id} not found.`);
    }
  } catch (e) {
    console.error("Error loading component:", file, e);
  }
};

async function loadAllIncludes() {
  if (pageType === "public") {
    const path = window.location.pathname;
    // Determine prefix based on location
    // Heuristic: if path contains '/pages/', we are one level fast.
    const isPages = path.includes("/pages/");
    const prefix = isPages ? ".." : ".";

    await loader("header", `${prefix}/components/header-public.html`);
    await loader("footer", `${prefix}/components/footer.html`);

    // Initialize header logic if it exists
    if (typeof headerFunction === "function") {
      headerFunction();
    }

    // Debug info
    const dateSpan = document.getElementById("date");
    if (dateSpan) console.log(dateSpan);
  } else if (pageType === "private") {
    // Assuming private pages are also distinct
    await loader("header", "../components/header.private.html");
  }
}

loadAllIncludes().catch((error) => {
  console.error("Failed to load includes:", error);
});
includeFinished = true;
