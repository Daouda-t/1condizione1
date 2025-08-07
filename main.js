let Voto = 30;

//if(Voto <= 18){
//    console.log('insufficiente');
//}else if (voto > 18 && voto <= 21){
 //   console.log('sufficiente');
//}else if (voto > 21 && voto <= 24){
//    console.log('buono');
//}else if (voto > 24 && voto <= 27){
 //   console.log('distinto');
//}else if (voto > 27 && voto <= 29){
//    console.log('ottimo');
//}else if (voto == 30){
//    console.log('eccellente');
//}else{
//    console.log('voto non valido');
//}
let voto = 33;

let giudizio;
switch (true) {
case voto <= 18:
    giudizio = 'insufficinete'
    break;
case voto > 18 && voto <= 21:
    giudizio = 'sufficinete'
    break;
case voto > 21 && voto <= 24:
    giudizio = 'buono'
    break;
case voto > 24 && voto <= 27:
    giudizio = 'distinto'
    break;
case voto > 27 && voto <= 29:
    giudizio = 'ottimo'
    break;
case voto == 30:
    giudizio = 'eccellente'
    break;
default:
    giudizio = 'voto non valido'
}
