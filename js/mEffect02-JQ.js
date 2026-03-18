// 출력용
$(window).mousemove(function (e) {
  $(".pageX").text(e.pageX); //브라우저 X좌표
  $(".pageY").text(e.pageY); //브라우저 Y좌표
});

// 마우스 움직임 효과
const cusor = $(".mouse__cursor");
const cusor2 = $(".mouse__cursor2");
const cusor3 = $(".mouse__cursor3");

$(window).mousemove((e) => {
  // cusor.css({ left: e.pageX - 5, top: e.pageY - 5 });
  // cusor2.css({ left: e.pageX - 15, top: e.pageY - 15 });

  gsap.to(cusor, { duration: 0.3, left: e.pageX - 5, top: e.pageY - 5 });
  gsap.to(cusor2, { duration: 0.8, left: e.pageX - 15, top: e.pageY - 15 });
  gsap.to(cusor3, { duration: 1.2, left: e.pageX - 25, top: e.pageY - 25 });
});

// 오버효과
$(".mouse__wrap span").hover(
  () => {
    cusor.addClass("active");
    cusor2.addClass("active");
    cusor3.addClass("active");
  },
  () => {
    cusor.removeClass("active");
    cusor2.removeClass("active");
    cusor3.removeClass("active");
  },
);

$("#header").hover(
  () => {
    cusor.addClasse("active2");
    cusor2.addClasse("active2");
    cusor3.addClasse("active2");
  },
  () => {
    cusor.removeClass("active3");
    cusor2.removeClass("active3");
    cusor3.removeClass("active3");
  },
);
