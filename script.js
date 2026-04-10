function predictGenre() {
    let song = document.getElementById("song").value.toLowerCase();
    let artist = document.getElementById("artist").value.toLowerCase();

    let genre = "Unknown";

    if (artist.includes("arijit") || song.includes("love")) {
        genre = "Pop";
    } else if (artist.includes("metal") || song.includes("rock")) {
        genre = "Rock";
    } else if (song.includes("night") || artist.includes("dj")) {
        genre = "EDM";
    } else {
        genre = "Jazz";
    }

    document.getElementById("result").innerText = genre;
}