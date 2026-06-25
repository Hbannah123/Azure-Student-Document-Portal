console.log(window.containerSasUrl);
async function loadFiles() {

    const fileList = document.getElementById("fileList");

    fileList.innerHTML = "Loading...";

    try {

        const response = await fetch(window.containerSasUrl + "&restype=container&comp=list");

        const xml = await response.text();

        const parser = new DOMParser();

        const xmlDoc = parser.parseFromString(xml, "application/xml");

        const blobs = xmlDoc.getElementsByTagName("Blob");

        fileList.innerHTML = "";

        if (blobs.length === 0) {
            fileList.innerHTML = "<p>No files uploaded yet.</p>";
            return;
        }

for (let i = 0; i < blobs.length; i++) {

    const name = blobs[i]
        .getElementsByTagName("Name")[0]
        .textContent;

    const downloadUrl =
        `${window.containerSasUrl.split("?")[0]}/${encodeURIComponent(name)}?${window.containerSasUrl.split("?")[1]}`;

   const div = document.createElement("div");
div.className = "file-card";

    div.style.margin = "15px";

    div.innerHTML = `
        <strong>📄 ${name}</strong><br><br>

        <a href="${downloadUrl}" target="_blank">
            <button>⬇ Download</button>
        </a>

        <button onclick="deleteFile('${name}')">
            🗑 Delete
        </button>

        <hr>
    `;

    fileList.appendChild(div);
}

    } catch (error) {

        console.error(error);

        fileList.innerHTML = "Failed to load files.";

    }

}

loadFiles();
async function deleteFile(fileName) {

    if (!confirm("Delete " + fileName + "?")) return;

    const parts = window.containerSasUrl.split("?");

    const url = `${parts[0]}/${encodeURIComponent(fileName)}?${parts[1]}`;

    const response = await fetch(url, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Deleted successfully!");
        loadFiles();
    } else {
        alert("Delete failed!");
    }

}