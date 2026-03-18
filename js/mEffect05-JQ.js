$(".mouse__wrap figure").mousemove((e) => {
  gsap.to(".mouse__cursor", { duration: 0.5, left: e.pageX - 10, top: e.pageY - 10 });

  // 기준점을 가운데로 맞추기
  let centerPageX = $(window).width() / 2 - e.pageX;
  let centerPageY = $(window).height() / 2 - e.pageY;

  // 출력용
  $(".mousePageX").text(e.pageX);
  $(".mousePageY").text(e.pageY);
  $(".centerPageX").text(e.pageX);
  $(".centerPageY").text(e.pageY);

  // 움직이기
  // style="transform:translate(10px, -5px)"

  // "문자열+변수+문자열"
  // $(".mouse__wrap figure img").attr({
  //   style: "transform:translate(" + centerPageX / 20 + "px," + centerPageY / 20 + "px)",
  // });
  // $(".mouse__wrap figure img").attr({
  //   style: "transform:translate(" + centerPageX + "+px," + centerPageY + "px)",
  // });
  // $(".mouse__wrap figure img").attr({
  //   style: `transform:transtion(${centerPageX}px,${centerPageY}px)`,
  // });

  // 탬플릿 리터널 방식 `문자열 ${변수} 문자열`
  $(".mouse__wrap").css({ transform: `transtion(${centerPageX / 20}px,${centerPageY / 20}px` });
});
