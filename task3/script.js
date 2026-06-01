
const endirimHesabla = (mebleg) => {
    let endirim = 0;

    if (mebleg >= 200) {
        endirim = (mebleg * 20) / 100; 
    } else if (mebleg >= 100) {
        endirim = (mebleg * 10) / 100; 
    } else {
        endirim = 0; 
    }

    let yekun = mebleg - endirim;

    console.log("İlkin mebleg: " + mebleg + " AZN");
    console.log("Edilen endirim: " + endirim + " AZN");
    console.log("Odeniləcek mebleğ: " + yekun + " AZN");
};


console.log("Test 1 (250 AZN üçün)");
endirimHesabla(250);

console.log("Test 2 (150 AZN üçün)");
endirimHesabla(150); 

console.log("Test 3 (80 AZN üçün)");
endirimHesabla(80);  