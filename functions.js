// write a function that checks if the lucky number 4 is equal to 4
/**if it is equal to 4, return "CONGRATULATIONS"
 * else return "TRY AGAIN"
 */

function luckyNumber(num){
    if(num === 4){
        return "CONGRATULATIONS"
    }else return "TRY AGAIN"
} let number = luckyNumber(4);
console.log(number)


function sayGoodbye(){
    console.log("Goodbye")
}
sayGoodbye();
sayGoodbye();


function square(num){
    return(num * 5)
}
console.log(square(5));

function checkAge(age){
    if(age > 18){
        return "ADULT"
    }else{
        return "MINOR"
    }
} console.log(checkAge(20));

let scores = [45, 72, 30, 90, 55];
function checkScore(score){
    if(score >= 50){
        return "PASS"
    }else{
        return "FAIL"
     }
     } for(i=0; i < scores.length; i++){
            console.log(checkScore(scores[i]))
    }

// loop
    let outcomes = [35, 50, 67, 42, 80, 29];
    function checkScore(result){
        if(result < 50){
            return "FAIL";
        }else if( result >= 50 && result <= 69){
            return "PASS";
            } else if(result >= 70){
                return "EXCELLENT"
            }else{
                return "NONE"
            }
    }for (let p = 0; p < outcomes.length; p++){
        console.log(checkScore(outcomes[p]))
    }

    function gradescore(score){
        if(score >= 70 && score <= 100){
            return "A"
        }else if(score >= 50 && score <= 69){
            return "B"
        }else if(score > 0 && score <= 49){
            return "F"
        }
    }console.log(gradescore(40));