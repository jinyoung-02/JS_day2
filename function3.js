// 지금까지 배운 js 문법 실습

function getAverage(scores) {
    // 평균 = 종합 / 개수
    //1. 총합 구하기 (반목문 이용)
    let sum = 0; // const는 변하지 않아서 let 이용하여 변수 할당
    for (const score of scores ) {
        sum += score
    }

    //2. 개수 scores.length
    return sum / scores.length
};

const scores = [80, 85, 92, 97];
const average = getAverage(scores)
console.log(average);