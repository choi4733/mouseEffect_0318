// 출력용
$(window).mousemove(function (e) {
  $(".pageX").text(e.pageX); //브라우저 X좌표
  $(".pageY").text(e.pageY); //브라우저 Y좌표
});

// 변수
const cusor = $(".mouse__cursor");
const width = $(".mouse__cursor").width() / 2;
const height = $(".mouse__cursor").height() / 2;

// 마우스 움직임 효과
$(window).mousemove((e) => {
  // cusor.css({ left: e.pageX - width, top: e.pageY - height });
  gsap.to(cusor, { duration: 0.4, left: e.pageX - width, top: e.pageY - height });
});

// 오버효과
$(".mouse__wrap").hover(
  () => {},
  () => {},
);
