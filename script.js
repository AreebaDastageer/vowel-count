
function countvowels(str){
    let count=0;
    str = str.toLowerCase();
    for(let i of str){
        if(i==="a"||i==="e"||i==="o"||i==="i"||i==="u")
            count++;
    }
    return count;
}
function showVowelCount(){
    let input = document.getElementById("userinput").value;
            let vowelCount = countvowels(input);
            document.getElementById("result").value = vowelCount;
}














