import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs";

const darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;

const themeVariables = darkMode
  ? {
      background: "#002b36",
      primaryColor: "#073642",
      primaryTextColor: "#eee8d5",
      primaryBorderColor: "#93a1a1",
      lineColor: "#a3b2b2",
      secondaryColor: "#073642",
      tertiaryColor: "#002b36",
      edgeLabelBackground: "#073642",
      clusterBkg: "#073642",
      clusterBorder: "#93a1a1",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }
  : {
      background: "#f8f6ef",
      primaryColor: "#f0eee5",
      primaryTextColor: "#293b40",
      primaryBorderColor: "#607d7b",
      lineColor: "#52666b",
      secondaryColor: "#f0eee5",
      tertiaryColor: "#f8f6ef",
      edgeLabelBackground: "#f8f6ef",
      clusterBkg: "#f0eee5",
      clusterBorder: "#9aaba8",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    };

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
  theme: "base",
  themeVariables,
  flowchart: {
    curve: "basis",
    htmlLabels: true,
    useMaxWidth: true,
  },
});

for (const code of document.querySelectorAll(
  ".post-content code.language-mermaid",
)) {
  const graph = document.createElement("div");
  graph.className = "mermaid";
  graph.textContent = code.textContent;
  code.closest(".language-mermaid")?.replaceWith(graph);
}

await mermaid.run({ querySelector: ".post-content .mermaid" });
