document.addEventListener('DOMContentLoaded', function() {
    console.log(" Page chargée - Initialisation en cours...");
    
    // FILTRE FILIÈRES 
    const inputRecherche = document.querySelector('.recherche-filieres input');
    if (inputRecherche) {
        console.log(" Initialisation filtre filières...");
        const cartesFilieres = document.querySelectorAll('.carte-filiere');
        
        inputRecherche.addEventListener('input', function() {
            const termeRecherche = this.value.toLowerCase();
            
            cartesFilieres.forEach(carte => {
                const texteCarte = carte.textContent.toLowerCase();
                carte.style.display = texteCarte.includes(termeRecherche) ? 'block' : 'none';
            });
        });
    }
    
    //  FILTRE ENSEIGNANTS 
    const filtresEnseignants = document.querySelectorAll('.filtre-btn');
    if (filtresEnseignants.length > 0) {
        console.log("Initialisation filtres enseignants...");
        
        const enseignants = document.querySelectorAll('.carte-enseignant');
        
        // Fonction de filtrage
        function filtrerEnseignants(categorie) {
            enseignants.forEach(enseignant => {
                if (categorie === 'tous') {
                    enseignant.style.display = 'block';
                } else {
                    const grade = enseignant.getAttribute('data-grade');
                    const matiere = enseignant.getAttribute('data-matiere');
                    
                    enseignant.style.display = (grade === categorie || matiere === categorie) 
                        ? 'block' : 'none';
                }
            });
        }
        
        filtresEnseignants.forEach(filtre => {
            filtre.addEventListener('click', function() {
                filtresEnseignants.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                filtrerEnseignants(this.getAttribute('data-filtre'));
            });
        });
        
        const corrections = { 'Maître': 'maitre', 'Professeur': 'professeur', 'TD': 'assistant' };
        enseignants.forEach(enseignant => {
            const currentGrade = enseignant.getAttribute('data-grade');
            if (corrections[currentGrade]) {
                enseignant.setAttribute('data-grade', corrections[currentGrade]);
            }
        });
    }
    
    //  HEURE DYNAMIQUE (ACCUEIL) 
    const elementHeure = document.getElementById('message-bienvenue');
    if (elementHeure) {
        console.log(" Initialisation heure dynamique...");
        
        function mettreAJourHeureDate() {
            const maintenant = new Date();
            const optionsHeure = { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit',
                hour12: false 
            };
            const optionsDate = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };
            const heureFormattee = maintenant.toLocaleTimeString('fr-FR', optionsHeure);
            const dateFormattee = maintenant.toLocaleDateString('fr-FR', optionsDate);
            
            elementHeure.innerHTML = `
                <div class="heure-date-dynamique">
                    <div class="date">${dateFormattee}</div>
                    <div class="heure">${heureFormattee}</div>
                </div>
            `;
        }
        
        mettreAJourHeureDate();
        setInterval(mettreAJourHeureDate, 1000);
    }
    
    //   FILTRE EMPLOI DU TEMPS 
    const btnTous = document.getElementById("Tous");
    const btnMatin = document.getElementById("Matin");
    const btnAprem = document.getElementById("aprem");
    
    if (btnTous || btnMatin || btnAprem) {
        console.log(" Initialisation filtres emploi du temps...");
        
        const lignesCours = document.querySelectorAll("tbody tr");
        
        function AfficheTous(){
            lignesCours.forEach(ligne => ligne.classList.remove("cache"));
        }
        
        function afficherMatin(){
            lignesCours.forEach(ligne => {
                const cellulesMatin = ligne.querySelectorAll('td[data-periode="matin"]');
                ligne.classList.toggle("cache", cellulesMatin.length === 0);
            });
        }
        
        function afficherAprem(){
            lignesCours.forEach(ligne => {
                const cellulesAprem = ligne.querySelectorAll('td[data-periode="aprem"]');
                ligne.classList.toggle("cache", cellulesAprem.length === 0);
            });
        }
        
        if (btnTous) btnTous.addEventListener("click", AfficheTous);
        if (btnMatin) btnMatin.addEventListener("click", afficherMatin);
        if (btnAprem) btnAprem.addEventListener("click", afficherAprem);
    }
    
    // VALIDATION FORMULAIRE CONTACT 
    const formContact = document.getElementById('formulaire-contact');
    if (formContact) {
        console.log(" Initialisation formulaire contact...");
        
        formContact.addEventListener('submit', function(event) {
            event.preventDefault();
            
            document.querySelectorAll('#formulaire-contact input, #formulaire-contact textarea')
                .forEach(champ => champ.style.borderColor = '#ddd');
            
            let estValide = true;
            const champs = [
                { id: 'nom', nom: 'Nom' },
                { id: 'email', nom: 'Email', type: 'email' },
                { id: 'sujet', nom: 'Sujet' },
                { id: 'message', nom: 'Message', min: 5 }
            ];
            
            champs.forEach(({ id, nom, type, min }) => {
                const champ = document.getElementById(id);
                const valeur = champ.value.trim();
                
                if (!valeur) {
                    champ.style.borderColor = 'red';
                    estValide = false;
                    console.log(`❌ ${nom} vide`);
                } else if (type === 'email' && (!valeur.includes('@') || !valeur.includes('.'))) {
                    champ.style.borderColor = 'red';
                    estValide = false;
                    console.log(`❌ ${nom} invalide`);
                } else if (min && valeur.length < min) {
                    champ.style.borderColor = 'red';
                    estValide = false;
                    console.log(`❌ ${nom} trop court (< ${min} caractères)`);
                } else {
                    console.log(`✅ ${nom} valide`);
                }
            });
            
            if (estValide) {
                console.log("🎉 Formulaire valide !");
                
                let succesMsg = document.getElementById('message-succes');
                if (!succesMsg) {
                    succesMsg = document.createElement('div');
                    succesMsg.id = 'message-succes';
                    succesMsg.style.cssText = `
                        background: #4CAF50;
                        color: white;
                        padding: 15px;
                        margin: 20px 0;
                        border-radius: 8px;
                        text-align: center;
                        font-weight: bold;
                    `;
                    formContact.parentNode.insertBefore(succesMsg, formContact);
                }
                
                succesMsg.textContent = ' Votre message a été envoyé avec succèes !';
                succesMsg.style.display = 'block';
                formContact.reset();
                
                setTimeout(() => succesMsg.style.display = 'none', 3000);
            }
        });
    }
    
    console.log(" Initialisation terminée avec succès !");
});

const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".links");

if (toggle && links) {
    toggle.addEventListener("click", () => {
        links.classList.toggle("active");
    });

    links.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            links.classList.remove("active");
        });
    });
}
