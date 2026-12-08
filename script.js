const button = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const song = document.getElementById("birthdaySong");

button.addEventListener("click", async () => {
    letter.classList.add("show");

    try {
        await song.play();
        console.log("Music playing!");
    } catch (error) {
        console.error("Music error:", error);
        alert("Music could not play. Check your MP3 file.");
    }

    button.textContent = "Your message is just below ♡";
    button.disabled = true;

    setTimeout(() => {
        letter.scrollIntoView({ behavior: "smooth" });
    }, 180);
});
