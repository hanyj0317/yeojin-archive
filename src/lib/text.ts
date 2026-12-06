/**
 * 제목이 차지할 대략적인 가로 폭(em 단위). 글씨 크기 자동 조절에 쓴다.
 * 한글은 1em, 영문 대문자·숫자는 약 0.66em, 그 외 영문은 약 0.56em, 공백은 0.3em으로 잡고
 * 약간의 여유를 더한다.
 */
export function estimateTitleUnits(title: string) {
  let units = 0;
  for (const char of title) {
    if (/[ㄱ-ㆎ가-힣]/.test(char)) units += 1;
    else if (char === " ") units += 0.3;
    else if (/[A-Z0-9]/.test(char)) units += 0.66;
    else units += 0.56;
  }
  return Math.max(units * 1.04, 1);
}
