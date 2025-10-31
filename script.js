// =============================
// Image Preview and Basic Validation
// =============================
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const extractedTextArea = document.getElementById("extractedText"); // Optional textarea if you show extracted text

imageInput.addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      preview.style.display = "block";
      preview.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

function processImage() {
  if (!imageInput.value) {
    alert("Please upload an image before extracting text!");
  } else {
    alert("Text extraction will start (Backend integration needed).");
  }
}

// =============================
// Copy Extracted Text
// =============================
function copyText() {
  const text = extractedTextArea?.value || "";
  if (text.trim() === "") {
    alert("No text available to copy!");
    return;
  }
  navigator.clipboard.writeText(text);
  alert("Text copied to clipboard!");
}

// =============================
// Download Extracted Text
// =============================
function downloadText() {
  const text = extractedTextArea?.value || "";
  if (text.trim() === "") {
    alert("No text available to download!");
    return;
  }

  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "extracted_text.txt";
  link.click();
}
