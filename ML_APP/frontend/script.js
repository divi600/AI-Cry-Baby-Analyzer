async function predict() {
  const fileInput = document.getElementById("audioFile");
  const loading = document.getElementById("loading");
  const result = document.getElementById("result");

  if (!fileInput.files.length) {
    alert("Please upload an audio file");
    return;
  }

  loading.classList.remove("hidden");
  result.classList.add("hidden");

  const formData = new FormData();
  formData.append("file", fileInput.files[0]);

  try {
    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.error) {
      document.getElementById("predictionText").innerText =
        "Error: " + data.error;
    } else {
      document.getElementById("predictionText").innerText =
        "Prediction: " + data.prediction;
    }

    loading.classList.add("hidden");
    result.classList.remove("hidden");

  } catch (error) {
    loading.classList.add("hidden");
    alert("Backend not running or error occurred");
    console.error(error);
  }
}
