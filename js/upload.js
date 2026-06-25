window.containerSasUrl = "https://studentportalbannah.blob.core.windows.net/documents?sp=rcwdl&st=2026-06-25T08:08:56Z&se=2026-06-30T16:23:56Z&spr=https&sv=2026-02-06&sr=c&sig=h5eQXWymJ6o17UghL8wJkHCcEsqQt2YVRGVeD9vOgjg%3D";

async function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const status = document.getElementById("status");

    if (fileInput.files.length === 0) {
        alert("Please select a file.");
        return;
    }

    const file = fileInput.files[0];

    // Split the URL into base URL and SAS token
    const parts = containerSasUrl.split("?");
    const containerUrl = parts[0];
    const sasToken = parts[1];

    const uploadUrl = `${containerUrl}/${encodeURIComponent(file.name)}?${sasToken}`;

    try {
        const response = await fetch(uploadUrl, {
            method: "PUT",
            headers: {
                "x-ms-blob-type": "BlockBlob",
                "Content-Type": file.type || "application/octet-stream"
            },
            body: file
        });

        if (response.ok) {
            status.innerHTML = "✅ File uploaded successfully!";
        } else {
            status.innerHTML = `❌ Upload failed (HTTP ${response.status})`;
            console.log(await response.text());
        }
    } catch (error) {
        console.error(error);
        status.innerHTML = "❌ Upload failed.";
    }
}