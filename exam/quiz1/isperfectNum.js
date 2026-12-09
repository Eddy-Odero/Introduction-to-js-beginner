function isPerfectNum(n) {
    if (n < 1){
        return false
    }
    let sum = 0;
    for(i =0;i < n;i++){
        let rem = n-i*Math.floor(n/i)
        if(rem == 0){
            sum+=i;
            
        }
    }
    return sum == i
}
