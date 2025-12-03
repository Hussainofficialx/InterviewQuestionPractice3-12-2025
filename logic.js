


// question1
// var arraystouper=["ahsan", "arsalan", "awais"]

// var arraytoupperdone=[];
// for(var r=0; r < arraystouper.length; r++){
    
// var x=arraystouper[r];
// x=x.toUpperCase();
// arraytoupperdone.push(x);

// }

// console.log(arraytoupperdone);




// question2
// var x=["a","b","d", "e" ,"y", "u","i","t","r","o","z"];
// for(var i=0; i<x.length; i++){
//     var y=x[i]
//     if(y=="a" ||y=="e" ||y=="i" ||y=="o" ||y=="u" ){
//       console.log(`the vowels are ${y}`)
//     }
// }



function palindrommme(str){
var reversestr=str.split('').reverse().join('');
if (reversestr===str){
    console.log("it is palindrome")
}
}

var str="madam";
palindrommme(str)







