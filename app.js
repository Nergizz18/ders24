let text= prompt("metin daxil edin ");
let a = false;

for(let i =0; i< text.length; i++){
    if (text[i] >= "0" && text[i] <= "9") {
        a = true;
        break;
    }
}


if ( a ) {
    console.log("Metnde reqem var");
    
} else {
    console.log("Metinde reqem yoxdur");
    
}
