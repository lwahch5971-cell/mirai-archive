const publicBtn = document.getElementById("publicBtn");
const secretBtn = document.getElementById("secretBtn");

const passwordSection = document.getElementById("passwordSection");
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const passwordMessage = document.getElementById("passwordMessage");

const hackSection = document.getElementById("hackSection");
const hackBar = document.getElementById("hackBar");
const hackPercent = document.getElementById("hackPercent");

const viewerSection = document.getElementById("viewerSection");
const viewerTitle = document.getElementById("viewerTitle");
const archiveImage = document.getElementById("archiveImage");

const secretNotice = document.getElementById("secretNotice");

const notesBtn = document.getElementById("notesBtn");
const notesSection = document.getElementById("notesSection");

/* الأصوات */

const clickSound = document.getElementById("clickSound");
const deniedSound = document.getElementById("deniedSound");
const hackSound = document.getElementById("hackSound");
const grantedSound = document.getElementById("grantedSound");

/* الصور */

const PUBLIC_IMAGE = "public-plan.png";
const SECRET_IMAGE = "secret-plan.png";

/* تشغيل صوت آمن */

function playSound(sound){

if(!sound) return;

sound.currentTime = 0;

sound.play().catch(() => {});

}

/* التصميم العام */

publicBtn.addEventListener("click", () => {

playSound(clickSound);

viewerSection.classList.remove("hidden");

secretNotice.classList.add("hidden");

notesSection.classList.add("hidden");

viewerTitle.textContent =
"التصميم العام لبرج ميراي المركزي";

archiveImage.classList.remove("glitch");

archiveImage.src = PUBLIC_IMAGE;

window.scrollTo({
top: viewerSection.offsetTop,
behavior: "smooth"
});

});

/* الملف المحمي */

secretBtn.addEventListener("click", () => {

playSound(clickSound);

passwordSection.classList.remove("hidden");

passwordInput.focus();

});

/* زر الفتح */

unlockBtn.addEventListener("click", checkPassword);

/* دعم زر Enter */

passwordInput.addEventListener("keydown", (event) => {

if(event.key === "Enter"){

checkPassword();

}

});

function checkPassword(){

playSound(clickSound);

const pass =
passwordInput.value.trim().toLowerCase();

if(
pass === "ميراي" ||
pass === "mirai"
){

passwordMessage.textContent = "";

startHack();

}else{

playSound(deniedSound);

passwordMessage.textContent =
"تم تسجيل محاولة وصول غير مصرح بها.";

passwordMessage.className = "denied";

}

}

/* شاشة الاختراق */

function startHack(){

passwordSection.classList.add("hidden");

hackSection.classList.remove("hidden");

hackBar.style.width = "0%";

hackPercent.textContent = "0%";

hackSound.currentTime = 0;

hackSound.play().catch(() => {});

let progress = 0;

const interval = setInterval(() => {

progress += Math.floor(
Math.random() * 12
) + 5;

if(progress > 100){

progress = 100;

}

hackBar.style.width =
progress + "%";

hackPercent.textContent =
progress + "%";

if(progress >= 100){

clearInterval(interval);

hackSound.pause();

grantedSound.currentTime = 0;

grantedSound.play().catch(() => {});

setTimeout(() => {

hackSection.classList.add("hidden");

showSecretFile();

},800);

}

},250);

}

/* الملف السري */

function showSecretFile(){

viewerSection.classList.remove("hidden");

viewerTitle.textContent =
"ملف داخلي - سري للغاية";

archiveImage.classList.remove("glitch");

archiveImage.src = SECRET_IMAGE;

archiveImage.onload = () => {

archiveImage.classList.add("glitch");

};

secretNotice.classList.remove("hidden");

window.scrollTo({
top: viewerSection.offsetTop,
behavior: "smooth"
});

}

/* ملاحظات المهندس */

notesBtn.addEventListener("click", () => {

playSound(clickSound);

notesSection.classList.remove("hidden");

window.scrollTo({
top: notesSection.offsetTop,
behavior: "smooth"
});

});
