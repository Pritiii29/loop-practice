function sumOfN(n) {
    let sum = 0;
    for(let i = 0; i <= n; i++){
        sum += i;
    }
    return sum;
}
console.log(sumOfN(10));

function printMultiplicationTable(n) {
    const result = [];
    for(i = 1; i <= 10; i++){
        result.push(`${n} * ${i} = ${n * i}`);
    }
  return result ;
}
console.log(printMultiplicationTable(2))

function countVowels(str) {
    let count = 0;
    const vowels = "aeiouAEIOU";
    for(let i =0; i<= str.length; i++){
        if(vowels.includes(str[i]))
        count++;
    }
  return count;
}
console.log(countVowels('priti bandewar evan'));