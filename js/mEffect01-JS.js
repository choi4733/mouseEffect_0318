// 출력용
window.addEventListener("mousemove", (event) => {
  document.querySelector(".clientX").innerText = event.clientX;
  document.querySelector(".clientY").innerText = event.clientY;
  document.querySelector(".offsetX").innerText = event.offsetX;
  document.querySelector(".offsetY").innerText = event.offsetY;
  document.querySelector(".pageX").innerText = event.pageX;
  document.querySelector(".pageY").innerText = event.pageY;
  document.querySelector(".screenX").innerText = event.screenX;
  document.querySelector(".screenY").innerText = event.screenY;
});

// 마우스 움직이기
window.addEventListener("mousemove", (e) => {
  document.querySelector(".mouse__cursor").style.left = e.clientX - 25 + "px";
  document.querySelector(".mouse__cursor").style.top = e.clientY - 25 + "px";
});

// 마우스 효과
// document.querySelector(".style1").addEventListener("mouseover", () => {
//   document.querySelector(".mouse__cursor").classList.add("style1");
// });
// document.querySelector(".style1").addEventListener("mouseout", () => {
//   document.querySelector(".mouse__cursor").classList.remove("style1");
// });
// document.querySelector(".style2").addEventListener("mouseover", () => {
//   document.querySelector(".mouse__cursor").classList.add("style2");
// });
// document.querySelector(".style2").addEventListener("mouseout", () => {
//   document.querySelector(".mouse__cursor").classList.remove("style2");
// });
// document.querySelector(".style3").addEventListener("mouseover", () => {
//   document.querySelector(".mouse__cursor").classList.add("style3");
// });
// document.querySelector(".style3").addEventListener("mouseout", () => {
//   document.querySelector(".mouse__cursor").classList.remove("style3");
// });
// document.querySelector(".style4").addEventListener("mouseover", () => {
//   document.querySelector(".mouse__cursor").classList.add("style4");
// });
// document.querySelector(".style4").addEventListener("mouseout", () => {
//   document.querySelector(".mouse__cursor").classList.remove("style4");
// });
// document.querySelector(".style1=5").addEventListener("mouseover", () => {
//   document.querySelector(".mouse__cursor").classList.add("style5");
// });
// document.querySelector(".style5").addEventListener("mouseout", () => {
//   document.querySelector(".mouse__cursor").classList.remove("style5");
// });
// document.querySelector(".style6").addEventListener("mouseover", () => {
//   document.querySelector(".mouse__cursor").classList.add("style6");
// });
// document.querySelector(".style6").addEventListener("mouseout", () => {
//   document.querySelector(".mouse__cursor").classList.remove("style6");
// });

// for문
// for (let i = 1; i <= 6; i++) {
//   document.querySelector(".style" + i).addEventListener("mouseover", () => {
//     document.querySelector(".mouse__cursor").classList.add("style" + i);
//   });
//   document.querySelector(".style" + i).addEventListener("mouseout", () => {
//     document.querySelector(".mouse__cursor").classList.remove("style" + i);
//   });
// }

// forEach()
// document.querySelectorAll(".mouse__wrap span").forEach((element, index) => {
//   element.addEventListener("mouseover", () => {
//     document.querySelector(".mouse__cursor").classList.add("style" + (index + 1));
//   });
//   element.addEventListener("mouseout", () => {
//     document.querySelector(".mouse__cursor").classList.remove("style" + (index + 1));
//   });
// });

//getattribute
document.querySelectorAll(".mouse__wrap span").forEach((element, index) => {
  let attr = element.getAttribute("class");

  element.addEventListener("mouseover", () => {
    document.querySelector(".mouse__cursor").classList.add(attr);
  });
  element.addEventListener("mouseout", () => {
    document.querySelector(".mouse__cursor").classList.remove(attr);
  });
});
