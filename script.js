
const generateBtn = document.getElementById("generateBtn");
const promptInput = document.getElementById("prompt");
const videoResult = document.getElementById("videoResult");
const statusText = document.getElementById("status");

generateBtn.addEventListener("click", async () => {
  const prompt = promptInput.value.trim();

  if (!prompt) {
    alert("Please enter a video description!");
    return;
  }

  statusText.textContent = "Generating your video...";
  generateBtn.disabled = true;

  try {
    const response = await fetch("/api/generate-video", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Video generation failed");
    }

    statusText.textContent = "Video generated successfully!";
    videoResult.innerHTML = `
      <video controls width="100%" src="${data.videoUrl}"></video>
    `;
  } catch (error) {
    statusText.textContent = error.message;
  } finally {
    generateBtn.disabled = false;
  }
});
