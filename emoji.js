const emojiBox = document.getElementById("emojiBox");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

const emojis = [
    "😀","😁","😂","🤣","😃","😄","😅","😆","😉","😊",
    "😍","😘","😎","🤩","🥳","😇","🤓","😜","🤪","🤗",
    "😺","😸","😹","🙈","🙉","🙊","🐶","🐱","🦁","🐯",
    "🐼","🐵","🐸","🐧","🐦","🌸","🌼","🌻","🌈","⭐",
    "🔥","💧","🍕","🍔","🍟","🍩","🍎","🍉","⚽","🏀"
];

generateBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    emojiBox.textContent = emojis[randomIndex];
});

copyBtn.addEventListener("click", () => {
    const emoji = emojiBox.textContent;
    navigator.clipboard.writeText(emoji);
    alert("Emoji copied to clipboard!");
});
