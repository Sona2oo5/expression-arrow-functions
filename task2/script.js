const netMaasHesabla = function(maas) {
    
    let vergi = (maas * 13) / 100;
    
    let net = maas - vergi;
    
    return net;
};


console.log("Net maas (1000 AZN ucun): " + netMaasHesabla(1000) + " AZN"); 
console.log("Net maas (500 AZN ucun): " + netMaasHesabla(500) + " AZN");   