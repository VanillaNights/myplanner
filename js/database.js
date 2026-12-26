var db;

const request = indexedDB.open("ThePlanner", 1);

request.onsuccess = (event) => {
    db = event.target.result;
    console.log("Database opened!");

    loadEvents();
};

request.onerror = (event) => {
    console.error(event.target.error);
};

request.onupgradeneeded = (event) => {
    const db = event.target.result;

    db.createObjectStore("agenda", {
        keyPath: "id"
    });
};