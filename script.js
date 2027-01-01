// function finalamount(amount){
	
// 	if(amount >= 1000){
// 		return amount-100;
// }	
// 	else{
// 		return amount;
// }
// }

// console.log(finalamount(900));
// console.log(finalamount(1000));
// console.log(finalamount(1200));

// for (let i=1;i<=5;i++){
// 		console.log("Receipt " +i);
// 	}

// const notebook = 2;
// const notebookprice = 150;
// const pen = 3;
// const penprice = 20;
// const charge = 40;

// const finalnotebook = notebook * notebookprice;
// const finalpen = pen * penprice ;

// const final = finalnotebook + finalpen;

// if (final >= 500){
// 	console.log(final);	
// }
// else{
// 	console.log(final+charge);
// }

const prices = [120, 80, 50,33,2,1,24,36,31,22,32,3333,2,234];

let total = 0;

for(let i=0;i<prices.length;i++){
	total+=prices[i];
	}
console.log(total);

