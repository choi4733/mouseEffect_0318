// 출력용
$(window).mousemove(function (event) {
  $(".clientX").text(event.clientX); //브라우저 X좌표
  $(".clientY").text(event.clientY); //브라우저 Y좌표
  $(".offsetX").text(event.offsetX); //요소의 X좌표
  $(".offsetY").text(event.offsetY); //요소의 Y좌표
  $(".pageX").text(event.pageX); //페이지의 X좌표
  $(".pageY").text(event.pageY); //페이지의 Y좌표
  $(".screenX").text(event.screenX); //디바이스의 X좌표
  $(".screenY").text(event.screenY); //디바이스의 Y좌표
});

// 마우스 움직이기
$(window).mousemove((e) => {
  $(".mouse__cursor").css({ left: e.clientX - 25, top: e.clientY - 25 });
});

// 마우스 오버효과
// $(".mouse__wrap .style1").mouseover(() => {
//   $(".mouse__cursor").addClass("style1");
// });
// $(".mouse__wrap .style1").mouseout(() => {
//   $(".mouse__cursor").removeClass("style1");
// });
// $(".mouse__wrap .style1").hover(
//   () => {
//     $(".mouse__cursor").addClass("style1");
//   },
//   () => {
//     $(".mouse__cursor").removeClass("style1");
//   },
// );
// $(".mouse__wrap .style2").hover(
//   () => {
//     $(".mouse__cursor").addClass("style2");
//   },
//   () => {
//     $(".mouse__cursor").removeClass("style2");
//   },
// );
// $(".mouse__wrap .style3").hover(
//   () => {
//     $(".mouse__cursor").addClass("style3");
//   },
//   () => {
//     $(".mouse__cursor").removeClass("style3");
//   },
// );
// $(".mouse__wrap .style4").hover(
//   () => {
//     $(".mouse__cursor").addClass("style4");
//   },
//   () => {
//     $(".mouse__cursor").removeClass("style4");
//   },
// );
// $(".mouse__wrap .style5").hover(
//   () => {
//     $(".mouse__cursor").addClass("style5");
//   },
//   () => {
//     $(".mouse__cursor").removeClass("style5");
//   },
// );
// $(".mouse__wrap .style6").hover(
//   () => {
//     $(".mouse__cursor").addClass("style6");
//   },
//   () => {
//     $(".mouse__cursor").removeClass("style6");
//   },
// );

// 반복문 for문
// for (let i = 1; i <= 6; i++) {
//   $(".mouse__wrap .style" + i).hover(
//     () => {
//       $(".mouse__cursor").addClass("style" + i);
//     },
//     () => {
//       $(".mouse__cursor").removeClass("style" + i);
//     },
//   );
// }

// 다중선택일떄 each문
// index : 배열의 번호 출력 (넘버링)
// element: 배열안의 값 하나 출력

$(".mouse__wrap span").each((index, element) => {
  $(element).hover(
    () => {
      $(".mouse__cursor").addClass("style" + (index + 1));
    },
    () => {
      $(".mouse__cursor").removeClass("style" + (index + 1));
    },
  );
});

// attr()
$(".mouse__wrap .span").hover(
  () => {
    $(".mouse__cursor").addClass($(this).attr("class"));
  },
  () => {
    $(".mouse__cursor").removeClass($(this).attr("class"));
  },
);
