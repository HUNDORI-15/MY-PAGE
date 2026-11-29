console.log("훈섭이의 대학생활 시작!");

/* 햄버거 메뉴 */
const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("open");
});

/* 테니스, 농구, 여행 드롭다운 메뉴 */
const menuBtn = document.querySelector("#menuBtn");
const dropdown = document.querySelector("#dropdown");

menuBtn.addEventListener("click", () => {
  dropdown.classList.toggle("show");
});

/* 다크모드 */
const darkBtn = document.querySelector("#darkBtn");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

/* 응원 버튼 */
const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");
const cheerMessage = document.querySelector("#cheerMessage");
let likes = 0;

likeBtn.addEventListener("click", () => {
  likes = likes + 1;
  likeCount.textContent = likes;

  if (likes >= 10) {
    cheerMessage.textContent = "졸업 후에도 가즈아~!";
  }
});

/* 카드를 클릭하면 선택 표시가 바뀝니다. */
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("selected");
  });
});
