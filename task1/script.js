const stipendiyaHesabla = (bal) => {

    const yoxla = () => {
        if (bal >= 80) {
            return true;
        } else {
            return false;
        }
    };

    if (yoxla() === true) {
        console.log("Stipendiya qazanir");
    } else {
        console.log("Qazana bilmir");
    }
};


stipendiyaHesabla(85); 
stipendiyaHesabla(75); 
stipendiyaHesabla(80); 
