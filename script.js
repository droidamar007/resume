/*
 * PDF export uses the browser's native print engine.
 * This keeps text selectable/searchable (unlike screenshot-based PDF exporters)
 * and always prints the current live HTML content. In the print dialog choose
 * "Save as PDF", paper size A4, margins None, and enable Background graphics.
 */
document.getElementById("downloadBtn").addEventListener("click", function () {
  window.print();
});
