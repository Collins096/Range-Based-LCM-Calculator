function smallestCommons(arr) {
    const min = Math.min(...arr);
    const max = Math.max(...arr);
  
    function gcd(a, b) {
      while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
      }
      return a;
    }
  
    function lcm(a, b) {
      return (a * b) / gcd(a, b);
    }
  
    let multiple = min;
  
    for (let i = min + 1; i <= max; i++) {
      multiple = lcm(multiple, i);
    }
  
    return multiple;
  }