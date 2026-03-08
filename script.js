let compliments = [

"Ты самая добрая и заботливая!",
"Ты самая красивая!",
"Ты делаешь этот мир светлее!",
"Ты вдохновляешь всех вокруг!",
"Пусть каждый день приносит радость!",
"Пусть мечты обязательно сбываются!",
"Пусть в жизни будет много счастья!",
"Ты делаешь жизнь ярче!",
"Спасибо за твою доброту!",
"Ты настоящая волшебница!"

];

function generate() {

let name = document.getElementById("name").value;
let role = document.getElementById("role").value;

let randomText =
compliments[Math.floor(Math.random() * compliments.length)];

let message = `
🌸 С 8 Марта, ${role} ${name}! 🌸

Желаю счастья, улыбок и весеннего настроения!
Пусть каждый день будет наполнен радостью,
любовью и теплом!

${randomText}

💖 Пусть в твоей жизни всегда цветут цветы! 💖
`;

let output = document.getElementById("output");
output.innerText = message;
output.classList.add("show");

createConfetti();
createFlowers();
}

function createConfetti(){

for(let i=0;i<40;i++){

let conf = document.createElement("div");

conf.className = "confetti";

conf.style.left = Math.random()*window.innerWidth+"px";

conf.style.animationDuration =
(Math.random()*3+2)+"s";

document.body.appendChild(conf);
}

}

function createFlowers(){

for(let i=0;i<20;i++){

let flower = document.createElement("div");

flower.className = "flower";

flower.style.left =
Math.random()*window.innerWidth+"px";

flower.style.animationDuration =
(Math.random()*5+3)+"s";

flower.innerHTML = "🌸";

document.body.appendChild(flower);

}

}