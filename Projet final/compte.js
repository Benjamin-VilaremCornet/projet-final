import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = 'https://eiugvwixjxdbgfyztsvp.supabase.co';
const supabaseAnonKey = 'sb_publishable_BDArT5BGvQvIMCY6q9kWBQ_KV4doc7X';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

let Data = [];
let username = ""; 
let panierAnonyme = [];

let AnonBBQ = 0;
let AnonTurkey = 0;
let AnonNachos = 0;
let AnonPizza = 0;

let priceBBQ;
let priceTurkey;
let priceNachos;
let pricePizza;

async function getPrices(){
    let { data: pricesData, error } = await supabase
        .from('Products')
        .select('*');
        if (error) {
            console.error('Erreur:', error);
            return;
        }
        else{
            priceBBQ = pricesData.find(product => product.Product === 'BBQ').Prix;
            priceTurkey = pricesData.find(product => product.Product === "Turkey").Prix;
            priceNachos = pricesData.find(product => product.Product === 'Nachos').Prix;
            pricePizza = pricesData.find(product => product.Product === 'Pizza').Prix;
        }
}

window.toggleDiv = function(divNom) {
    var divElement = document.getElementById(divNom);
    
    if (divElement.classList.contains("hidden")) {
        divElement.classList.remove("hidden");
    } else {
        divElement.classList.add("hidden");
    }

    if (divNom === 'divCompte') {
        if (!username) {
            document.getElementById('not-logged-in').classList.remove('hidden');
            document.getElementById('logged-in').classList.add('hidden');
        } else {
            document.getElementById('not-logged-in').classList.add('hidden');
            document.getElementById('logged-in').classList.remove('hidden');
        }
    }
    if (divNom === 'divPanier') {
        togglePrixPanier();
    }
};
function togglePrixPanier(){
    if(document.getElementById("nombreItems").innerText == "0"){
        document.getElementById("panier-vide").classList.remove("hidden");
        document.querySelectorAll('.panier-text').forEach(elem => elem.classList.add("hidden"));
    }
    else{
        document.getElementById("panier-vide").classList.add("hidden");
        document.querySelectorAll('.panier-text').forEach(elem => elem.classList.remove("hidden"));
    }
}
async function getProduits() {
    let { data: produitsData, error } = await supabase
        .from('Users')
        .select('*');
    if (error) {
        console.error('Erreur:', error);
        return;
    }
    Data = produitsData;
    console.log('Données chargées:', Data);
}

window.onload = async function() {
    await getPrices();
    await getProduits();
};

window.AjouterPanier = async function(nomProduit) {
    
    if (username !== "") {
        let dbColumn = "";
    if (nomProduit === 'BBQ Chicken') dbColumn = 'BBQ';
    else if (nomProduit === 'Turkey') dbColumn = 'Turkey';
    else if (nomProduit === 'Nachos') dbColumn = 'Nachos';
    else if (nomProduit === 'Pizza') dbColumn = 'Pizza';

    let currentUserData = Data.find(user => user.Username === username);

    if (currentUserData && dbColumn) {
        let newCount = currentUserData[dbColumn] + 1;

        const { error } = await supabase
            .from('Users')
            .update({ [dbColumn]: newCount })
            .eq('Username', username);

        if (error) {
            console.error("Erreur de mise à jour:", error);
            alert("Erreur lors de l'ajout au panier.");
            return;
        }

        currentUserData[dbColumn] = newCount;
        alert(nomProduit + " ajouté!");
    }

    AfficherPanier();
    }
    else {
        panierAnonyme.push(nomProduit);
        let panierContenu = document.querySelector('.panier-contenu');
        panierContenu.innerHTML = "";

        for (let item of panierAnonyme) {
            if (item == "BBQ") AnonBBQ++;
            else if (item == "Turkey") AnonTurkey++;
            else if (item == "Nachos") AnonNachos++;
            else if (item == "Pizza") AnonPizza++;
        }
    
        let totalItems = 0;
        
        const CreerDiv = (text, count) => {
            if (count > 0) {
                let div = document.createElement('div');
                div.style.border = "1px solid black";
                div.style.margin = "5px";
                div.style.padding = "5px";
                div.innerHTML = text + " x " + count;
                panierContenu.appendChild(div);
                totalItems += count;
            }
        };

        CreerDiv("BBQ Chicken Dippers", AnonBBQ);
        CreerDiv("Turkey Stack 'ems", AnonTurkey);
        CreerDiv("Fiesta Nachos", AnonNachos);
        CreerDiv('"The Pizza"', AnonPizza);

        document.querySelector('#btnPanier span').innerText = totalItems;

        if (totalItems === 0) {
            panierContenu.innerHTML = "<div>Votre panier est vide.</div>";
        }


let subTotal = (AnonBBQ * priceBBQ) + (AnonTurkey * priceTurkey) + (AnonNachos * priceNachos) + (AnonPizza * pricePizza);

document.getElementById('span-cout').innerText = subTotal.toFixed(2) + " $";
document.getElementById("span-taxes").innerText = (subTotal * 0.13).toFixed(2) + " $";
document.getElementById("span-total").innerText = (subTotal * 1.13).toFixed(2) + " $";
    }
}

function AfficherPanier() {
    let panierContenu = document.querySelector('.panier-contenu');
    panierContenu.innerHTML = "";

    let currentUserData = Data.find(user => user.Username === username);
    
    if (currentUserData) {
        let totalItems = 0;
        
        const CreerDiv = (text, count) => {
            if (count > 0) {
                let div = document.createElement('div');
                div.style.border = "1px solid black";
                div.style.margin = "5px";
                div.style.padding = "5px";
                div.innerHTML = text + " x " + count;
                panierContenu.appendChild(div);
                totalItems += count;
            }
        };

        CreerDiv("BBQ Chicken Dippers", currentUserData.BBQ);
        CreerDiv("Turkey Stack 'ems", currentUserData.Turkey);
        CreerDiv("Fiesta Nachos", currentUserData.Nachos);
        CreerDiv('"The Pizza"', currentUserData.Pizza);

        document.querySelector('#btnPanier span').innerText = totalItems;

        if (totalItems === 0) {
            panierContenu.innerHTML = "<div>Votre panier est vide.</div>";
        }

        document.getElementById('span-cout').innerText = currentUserData.BBQ * priceBBQ + currentUserData.Turkey * priceTurkey + currentUserData.Nachos * priceNachos + currentUserData.Pizza * pricePizza + " $";
        document.getElementById("span-taxes").innerText = ((currentUserData.BBQ * priceBBQ + currentUserData.Turkey * priceTurkey + currentUserData.Nachos * priceNachos + currentUserData.Pizza * pricePizza) * 0.13).toFixed(2) + " $";
        document.getElementById("span-total").innerText = ((currentUserData.BBQ * priceBBQ + currentUserData.Turkey * priceTurkey + currentUserData.Nachos * priceNachos + currentUserData.Pizza * pricePizza) * 1.13).toFixed(2) + " $";
    }
}

window.creerCompte = async function() {
    var usernameInput = document.querySelector('#not-logged-in input[type="text"]').value;
    var passwordInput = document.querySelectorAll('#not-logged-in input[type="password"]')[0].value;
    var passwordConfirmInput = document.querySelectorAll('#not-logged-in input[type="password"]')[1].value;
    
    if (passwordInput !== passwordConfirmInput) {
        alert("Les mots de passe ne correspondent pas.");
        return;
    }
    
    if (usernameInput) {
        DoLogin(usernameInput);
    }
}

window.login = async function() {
    var usernameInput = document.querySelector('#not-logged-in input[type="text"]').value;
    if(usernameInput) {
        DoLogin(usernameInput);
    } else {
        alert("Veuillez entrer un nom d'utilisateur");
    }
}

function DoLogin(userParams) {
    username = userParams;
    
    document.getElementById('not-logged-in').classList.add('hidden');
    document.getElementById('logged-in').classList.remove('hidden');
    document.getElementById('btnCompte').innerHTML = '<i class="material-icons">account_circle</i>Mon compte : ' + username;
    
    AfficherPanier();
    togglePrixPanier();
}

window.logout = function() {
    username = ""; 
    document.querySelector('#not-logged-in input[type="text"]').value = '';
    document.querySelectorAll('#not-logged-in input[type="password"]')[0].value = '';
    document.querySelectorAll('#not-logged-in input[type="password"]')[1].value = '';

    document.getElementById('not-logged-in').classList.remove('hidden');
    document.getElementById('logged-in').classList.add('hidden');
    document.getElementById('btnCompte').innerHTML = '<i class="material-icons">account_circle</i>Mon compte : Utilisateur Anonyme';
    
    document.querySelector('.panier-contenu').innerHTML = "<div>Votre panier est vide.</div>";
    document.querySelector('#btnPanier span').innerText = "0";
    togglePrixPanier();
}