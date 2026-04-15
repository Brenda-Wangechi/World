let baseUrl = "https://api.dictionaryapi.dev/api/v2/entries/en/";
fetch(`${baseUrl}${word}`);

function onSearchButtonClick() {
    let word = document.getElementById("search-input").value.trim();

    if (word) {
        searchWord(word);
    } else {
        alert("Please enter a word to search.");
    }
}
async function searchWord(word) {
    let resultContainer = document.getElementById("result-container");

    try {
        let response = await fetch(`${baseUrl}${word}`);
        let data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || "Word not found");
        }

        let element = data[0];

        resultContainer.innerHTML = `
            <h2>${element.word}</h2>
            <p><strong>Part of Speech:</strong> ${element.meanings?.[0]?.partOfSpeech || "N/A"}</p>
            <p><strong>Phonetic:</strong> ${element.phonetic || "N/A"}</p>
            <p><strong>Origin:</strong> ${element.origin || "N/A"}</p>
            <p><strong>Example:</strong> ${element.meanings?.[0]?.definitions?.[0]?.example || "No example available"}</p>
            <p><strong>Synonyms:</strong> ${element.meanings?.[0]?.definitions?.[0]?.synonyms?.join(", ") || "No synonyms available"}</p>
            <p><strong>Antonyms:</strong> ${element.meanings?.[0]?.definitions?.[0]?.antonyms?.join(", ") || "No antonyms available"}</p>
            <p><strong>Audio:</strong> ${element.phonetics?.[0]?.audio ? `<audio controls src="${element.phonetics[0].audio}"></audio>` : "No audio available"}</p>
            <p><strong>Definition:</strong> ${element.meanings?.[0]?.definitions?.[0]?.definition || "No definition available"}</p>
        `;

    } catch (error) {
        console.error("Error fetching dictionary data:", error);
        resultContainer.innerHTML = `<p>Error: ${error.message}</p>`;
    }
}
