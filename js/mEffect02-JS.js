//마우스 움직임 효과
const curosr = document.querySelector(".mouse__cursor");
const curosr2 = document.querySelector(".mouse__cursor2");
const curosr3 = document.querySelector(".mouse__cursor3");
const span = document.querySelectorAll(".mouse__wrap span");
const header = document.querySelector("#header");
const info = document.querySelector(".mouse__info");
const footer = document.querySelector("#footer");

window.addEventListener("mousemove", (e) => {
  // curosr.style.left = e.pageX - 5 + "px";
  // curosr.style.top = e.pageY - 5 + "px";
  // curosr2.style.left = e.pageX - 15 + "px";
  // curosr2.style.top = e.pageY - 15 + "px";
  // curosr3.style.left = e.pageX - 35 + "px";
  // curosr3.style.top = e.pageY - 35 + "px";

  // gsap
  gsap.to(curosr, { duration: 0.3, left: e.pageX - 5, top: e.pageY - 5 });
  gsap.to(curosr2, { duration: 0.8, left: e.pageX - 15, top: e.pageY - 15 });
  gsap.to(curosr3, { duration: 1.2, left: e.pageX - 25, top: e.pageY - 25 });

  // 오버효과
  span.forEach((element) => {
    element.addEventListener("mouseover", () => {
      curosr.classList.add("active");
      curosr2.classList.add("active");
      curosr3.classList.add("active");
    });
    element.addEventListener("mouseout", () => {
      curosr.classList.remove("active");
      curosr2.classList.remove("active");
      curosr3.classList.remove("active");
    });
  });
  header.addEventListener("mouseover", () => {
    curosr.classList.add("active2");
    curosr2.classList.add("active2");
    curosr3.classList.add("active2");
  });
  header.addEventListener("mouseout", () => {
    curosr.classList.remove("active2");
    curosr2.classList.remove("active2");
    curosr3.classList.remove("active2");
  });
  info.addEventListener(".mouseover", () => {
    curosr.classList.add("active3");
    curosr2.classList.add("active3");
    curosr3.classList.add("active3");
  });
  info.addEventListener(".mouseout", () => {
    curosr.classList.remove("active3");
    curosr2.classList.remove("active3");
    curosr3.classList.remove("active3");
  });
  footer.addEventListener(".mouseover", () => {
    curosr.classList.add("active2");
    curosr2.classList.add("active2");
    curosr3.classList.add("active2");
  });
  footer.addEventListener(".mouseout", () => {
    curosr.classList.remove("active2");
    curosr2.classList.remove("active2");
    curosr3.classList.remove("active2");
  });

  // 출력
  document.querySelector(".pageX").innerText = e.pageX;
  document.querySelector(".pageY").innerText = e.pageY;
});
