//마우스 움직임 효과
const curosr = document.querySelector(".mouse__cursor");
const span = document.querySelectorAll(".mouse__wrap span");
const header = document.querySelector("#header");
const info = document.querySelector(".mouse__info");
const footer = document.querySelector("#footer");

const width = curosr.offsetWidth / 2;
const height = curosr.offsetHeight / 2;

window.addEventListener("mousemove", (e) => {
  gsap.to(curosr, { duration: 0.4, left: e.pageX - width, top: e.pageY - height });
});

// forEach
span.forEach((element) => {
  element.addEventListener("mouseover", () => {
    curosr.classList.add("active");
  });
  element.addEventListener("mouseout", () => {
    curosr.classList.remove("active");
  });
  // document.querySelectorAll(".mouse__wrap span").forEach((element, index) => {
  //   element.addEventListener("mouseover", () => {
  //     document.querySelector(".mouse__cursor").classList.add("active");
  //   });
  //   element.addEventListener("mouseout", () => {
  //     document.querySelector(".mouse__cursor").classList.remove("active");
  //   });
});

header.addEventListener("mouseover", () => {
  curosr.classList.add("show");
  header.addEventListener("mouseout", () => {
    curosr.classList.remove("show");
  });
});

info.addEventListener("mouseover", () => {
  curosr.classList.add("active");
  info.addEventListener("mouseout", () => {
    curosr.classList.remove("active");
  });
});

footer.addEventListener("mouseover", () => {
  curosr.classList.add("active");
  footer.addEventListener("mouseout", () => {
    curosr.classList.remove("active");
  });
});
