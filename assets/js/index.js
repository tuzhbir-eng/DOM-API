const likeBtn = document.getElementById("like");
const likeCount = document.getElementById("likeCount");

let count = false;

function liked(e) {
  count = !count;
  likeBtn.classList.toggle("liked");
  likeCount.textContent = count ? 1 : 0;
}

likeBtn.addEventListener("click", liked);

// likeBtn.textContent =  isLiked?  '1' : '0';

// function disliked(e) {
//   if (isLiked) {
//     likeBtn.setAttribute("style", "color: rgb(30, 114, 75)");
//   }
// }

const subBtn = document.getElementById("sub");
let isSubbed = false;
function subbed(e) {
  if (isSubbed !== true) {
    subBtn.textContent = "Subscribed";
    isSubbed = true;
  } else {
    subBtn.textContent = "Subscribe";
    isSubbed = false;
  }
}

likeBtn.addEventListener("click", liked);
subBtn.addEventListener("click", subbed);

const operator = document.querySelector("#num");
function showOper(e) {
  operator.textContent = "Kyivstar: +38097*******";
}
function hideOper(e) {
  operator.textContent = "+38097*******";
}
operator.addEventListener("mouseenter", showOper);
operator.addEventListener("mouseleave", hideOper);

const contactsInfo = document.querySelector("#contactInfo");
const contactsBtn = document.querySelector("#visibility");
let isClicked = false;
function show(e) {
  if (isClicked !== true) {
    contactsBtn.textContent = "Hide";
    contactsInfo.setAttribute("style", "visibility: visible");
    isClicked = true;
  } else {
    contactsBtn.textContent = "Show contancts";
    contactsInfo.setAttribute("style", "visibility: hidden");

    isClicked = false;
  }
}
contactsBtn.addEventListener("click", show);

const navMenu = document.querySelectorAll(".navBtn");

navMenu.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    console.log(`You choose ${e.target.textContent}`);
  });
});