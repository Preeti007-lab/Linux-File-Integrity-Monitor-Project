let baselineHash = null;
let baselineName = null;

const originalInput = document.getElementById("originalFile");
const modifiedInput = document.getElementById("modifiedFile");
const originalHashOutput = document.getElementById("originalHash");
const modifiedHashOutput = document.getElementById("modifiedHash");
const resultOutput = document.getElementById("result");

async function calculateHash(file) {
    const buffer = await file.arrayBuffer();

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        buffer
    );

    const hashArray = Array.from(
        new Uint8Array(hashBuffer)
    );

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

document.getElementById("generateBtn")
    .addEventListener("click", async () => {

        const file = originalInput.files[0];

        if (!file) {
            alert("Please select an original file.");
            return;
        }

        try {
            baselineHash = null;
            baselineName = null;
            originalHashOutput.textContent = "Calculating...";
            modifiedHashOutput.textContent = "";
            resultOutput.textContent = "";

            const hash = await calculateHash(file);

            baselineHash = hash;
            baselineName = file.name;

            originalHashOutput.textContent =
                "Baseline SHA-256: " + hash;

        } catch (error) {
            originalHashOutput.textContent =
                "Could not calculate hash: " + error.message;
        }
    });

document.getElementById("compareBtn")
    .addEventListener("click", async () => {

        if (!baselineHash) {
            alert("Generate a baseline first.");
            return;
        }

        const file = modifiedInput.files[0];

        if (!file) {
            alert("Please select a file to compare.");
            return;
        }

        modifiedHashOutput.textContent = "Calculating...";
        resultOutput.textContent = "";

        try {
            const currentHash = await calculateHash(file);

            modifiedHashOutput.textContent =
                "Current SHA-256: " + currentHash;

            if (baselineName !== file.name) {
                resultOutput.textContent =
                    "⚠️ Different filename selected. " +
                    "Comparing file contents only.";
            }

            if (baselineHash === currentHash) {
                resultOutput.textContent +=
                    " ✅ File integrity verified. Contents match.";
                resultOutput.style.color = "#86efac";
            } else {
                resultOutput.textContent +=
                    " 🚨 File contents have changed!";
                resultOutput.style.color = "#fca5a5";
            }

        } catch (error) {
            modifiedHashOutput.textContent =
                "Could not calculate hash: " + error.message;
        }
    });

originalInput.addEventListener("change", () => {
    baselineHash = null;
    baselineName = null;
    originalHashOutput.textContent = "";
    modifiedHashOutput.textContent = "";
    resultOutput.textContent = "";
});

modifiedInput.addEventListener("change", () => {
    modifiedHashOutput.textContent = "";
    resultOutput.textContent = "";
});
