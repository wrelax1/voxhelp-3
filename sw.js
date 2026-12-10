const CACHE_NAME = "legacy-voxhelp33-c4-p1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.json",
    "./icon-192.png",
    "./icon-512.png",

    "./pictogrammes/respiration.jpg",
    "./pictogrammes/aspirer.jpg",
    "./pictogrammes/secretions.jpg",
    "./pictogrammes/tracheodouleur.jpg",
    "./pictogrammes/boucheseche.jpg",
    "./pictogrammes/respiremieux.jpg",
    "./pictogrammes/couchez.jpg",
    "./pictogrammes/chaise.jpg",
    "./pictogrammes/redressez.jpg",
    "./pictogrammes/montez.jpg",
    "./pictogrammes/tournez.jpg",
    "./pictogrammes/tete-lit-haute.jpg",
    "./pictogrammes/tete-lit-bas.jpg",
    "./pictogrammes/jambes-haut.jpg",
    "./pictogrammes/jambes-bas.jpg",
    "./pictogrammes/oreiller.jpg",
    "./pictogrammes/couverture.jpg",
    "./pictogrammes/position-mal.jpg",
    "./pictogrammes/position-ok.jpg",
    "./pictogrammes/aidezmoi.jpg",
    "./pictogrammes/senspasbien.jpg",
    "./pictogrammes/cavamieux.jpg",
    "./pictogrammes/intimité.jpg",
    "./pictogrammes/constipé.jpg",
    "./pictogrammes/gaz.jpg",
    "./pictogrammes/diarrhee.jpg",
    "./pictogrammes/nausee.jpg",
    "./pictogrammes/vertiges.jpg",
    "./pictogrammes/faible.jpg",
    "./pictogrammes/frissons.jpg",
    "./pictogrammes/medicpasok.jpg",
    "./pictogrammes/chaud.jpg",
    "./pictogrammes/froid.jpg",
    "./pictogrammes/chambre.jpg",
    "./pictogrammes/cafeteria.jpg",
    "./pictogrammes/dehors.jpg",
    "./pictogrammes/maison.jpg",
    "./pictogrammes/changezmoi.jpg",
    "./pictogrammes/uriner.jpg",
    "./pictogrammes/selle.jpg",
    "./pictogrammes/manger.jpg",
    "./pictogrammes/boire.jpg",
    "./pictogrammes/douche.jpg",
    "./pictogrammes/brosserdents.jpg",
    "./pictogrammes/laverface.jpg",
    "./pictogrammes/raser.jpg",
    "./pictogrammes/coiffer.jpg",
    "./pictogrammes/lunettes.jpg",
    "./pictogrammes/sonotone.jpg",
    "./pictogrammes/dentier.jpg",
    "./pictogrammes/tshirt.jpg",
    "./pictogrammes/pantalons.jpg",
    "./pictogrammes/pullover.jpg",
    "./pictogrammes/chaussures.jpg",
	"./pictogrammes/manteau.jpg",
    "./pictogrammes/porte-fermer.jpg",
    "./pictogrammes/porte-ouvrir.jpg",
    "./pictogrammes/rideaux-fermer.jpg",
    "./pictogrammes/rideaux-ouvrir.jpg",
    "./pictogrammes/lumiere-on.jpg",
    "./pictogrammes/lumiere-off.jpg",
    "./pictogrammes/bruit.jpg",
    "./pictogrammes/fenetre-ouvrir.jpg",
    "./pictogrammes/fenetre-fermer.jpg",
    "./pictogrammes/television.jpg",
    "./pictogrammes/musique.jpg",
    "./pictogrammes/telephone.jpg",
    "./pictogrammes/chargez.jpg",
    "./pictogrammes/dormir.jpg",
    "./pictogrammes/peur.jpg",
    "./pictogrammes/triste.jpg",
    "./pictogrammes/colère.jpg",
    "./pictogrammes/marre.jpg",
    "./pictogrammes/découragé.jpg",
    "./pictogrammes/seul.jpg",
    "./pictogrammes/fatigué.jpg",
    "./pictogrammes/ennui.jpg",
    "./pictogrammes/content.jpg",
    "./pictogrammes/mieux.jpg",
    "./pictogrammes/restez.jpg",
    "./pictogrammes/partez.jpg",
    "./pictogrammes/pasparler.jpg",
    "./pictogrammes/mal-tête.jpg",
    "./pictogrammes/mal-cou.jpg",
    "./pictogrammes/mal-poitrine.jpg",
    "./pictogrammes/mal-dos.jpg",
    "./pictogrammes/mal-ventre.jpg",
    "./pictogrammes/mal-epaule.jpg",
    "./pictogrammes/mal-bras.jpg",
    "./pictogrammes/mal-main.jpg",
    "./pictogrammes/mal-hanche.jpg",
    "./pictogrammes/ma-cul.jpg",
    "./pictogrammes/mal-jambe.jpg",
    "./pictogrammes/mal-pied.jpg",
    "./pictogrammes/mal-front.jpg",
    "./pictogrammes/mal-nuque.jpg",
    "./pictogrammes/mal-oeil.jpg",
    "./pictogrammes/mal-oreille.jpg",
    "./pictogrammes/mal-machoire.jpg",
    "./pictogrammes/mal-toute-tete.jpg",
    "./pictogrammes/mal-poitrine-gauche.jpg",
    "./pictogrammes/mal-poitrine-droite.jpg",
    "./pictogrammes/mal-cotes.jpg",
    "./pictogrammes/mal-poitrine-centre.jpg",
    "./pictogrammes/mal-poitrine-toute.jpg",
    "./pictogrammes/mal-dos-haut.jpg",
    "./pictogrammes/mal-dos-centre.jpg",
    "./pictogrammes/mal-dos-gauche.jpg",
    "./pictogrammes/mal-dos-droite.jpg",
    "./pictogrammes/mal-dos-bas.jpg",
    "./pictogrammes/mal-dos-tout.jpg",
    "./pictogrammes/mal-ventre-haut.jpg",
    "./pictogrammes/mal-ventre-centre.jpg",
    "./pictogrammes/mal-ventre-gauche.jpg",
    "./pictogrammes/mal-ventre-droite.jpg",
    "./pictogrammes/mal-ventre-bas.jpg",
    "./pictogrammes/mal-ventre-vessie.jpg",
    "./pictogrammes/mal-ventre-genital.jpg",
    "./pictogrammes/mal-ventre-tout.jpg",
    "./pictogrammes/fesse-gauche.jpg",
    "./pictogrammes/fesse-droite.jpg",
    "./pictogrammes/sacrum.jpg",
    "./pictogrammes/anus.jpg",
    "./pictogrammes/fesses-deux.jpg",

    /* ALIMENTATION / LOISIRS */
    "./pictogrammes/alimentation-loisirs/feculents.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/pain.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/pates.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/riz.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/pommes_de_terre.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/puree.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/cereales.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/biscottes.jpg",
    "./pictogrammes/alimentation-loisirs/feculents/lentilles.jpg",
    "./pictogrammes/alimentation-loisirs/legumes.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/carottes.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/tomates.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/salade.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/haricots_verts.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/courgettes.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/brocolis.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/epinards.jpg",
    "./pictogrammes/alimentation-loisirs/legumes/petits_pois.jpg",
    "./pictogrammes/alimentation-loisirs/fruits.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/pomme.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/banane.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/orange.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/poire.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/fraise.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/raisin.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/peche.jpg",
    "./pictogrammes/alimentation-loisirs/fruits/melon.jpg",
    "./pictogrammes/alimentation-loisirs/viandes.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/poulet.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/boeuf.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/porc.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/jambon.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/saucisse.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/poisson.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/crevettes.jpg",
    "./pictogrammes/alimentation-loisirs/viandes/oeufs.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/lait.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/yogourt.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/fromage.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/beurre.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/creme.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/sere.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/fromage_blanc.jpg",
    "./pictogrammes/alimentation-loisirs/laitiers/lait_vegetal.jpg",
    "./pictogrammes/alimentation-loisirs/desserts.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/gateau.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/glace.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/chocolat.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/bonbons.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/tarte.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/biscuits.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/compote.jpg",
    "./pictogrammes/alimentation-loisirs/desserts/creme_dessert.jpg",
    "./pictogrammes/alimentation-loisirs/boissons.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/eau_plate.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/eau_gazeuse.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/jus_de_fruits.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/cafe.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/the.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/chocolat_chaud.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/biere.jpg",
    "./pictogrammes/alimentation-loisirs/boissons/vin.jpg",
    "./pictogrammes/alimentation-loisirs/plats.jpg",
    "./pictogrammes/alimentation-loisirs/plats/petit_dejeuner.jpg",
    "./pictogrammes/alimentation-loisirs/plats/repas_de_midi.jpg",
    "./pictogrammes/alimentation-loisirs/plats/repas_du_soir.jpg",
    "./pictogrammes/alimentation-loisirs/plats/soupe.jpg",
    "./pictogrammes/alimentation-loisirs/plats/sandwich.jpg",
    "./pictogrammes/alimentation-loisirs/plats/pizza.jpg",
    "./pictogrammes/alimentation-loisirs/plats/plat_vegetarien.jpg",
    "./pictogrammes/alimentation-loisirs/plats/plat_du_jour.jpg",
    "./pictogrammes/alimentation-loisirs/lecture.jpg",
    "./pictogrammes/alimentation-loisirs/lecture/livre.jpg",
    "./pictogrammes/alimentation-loisirs/lecture/magazine.jpg",
    "./pictogrammes/alimentation-loisirs/lecture/journal.jpg",
    "./pictogrammes/alimentation-loisirs/lecture/ecrire.jpg",
    "./pictogrammes/alimentation-loisirs/lecture/livre_audio.jpg",
    "./pictogrammes/alimentation-loisirs/lecture/bande_dessinee.jpg",
    "./pictogrammes/alimentation-loisirs/musique.jpg",
    "./pictogrammes/alimentation-loisirs/musique/ecouter_musique.jpg",
    "./pictogrammes/alimentation-loisirs/musique/radio.jpg",
    "./pictogrammes/alimentation-loisirs/musique/chanter.jpg",
    "./pictogrammes/alimentation-loisirs/musique/concert.jpg",
    "./pictogrammes/alimentation-loisirs/musique/jouer_instrument.jpg",
    "./pictogrammes/alimentation-loisirs/musique/danser.jpg",
    "./pictogrammes/alimentation-loisirs/cinema.jpg",
    "./pictogrammes/alimentation-loisirs/cinema/film.jpg",
    "./pictogrammes/alimentation-loisirs/cinema/serie.jpg",
    "./pictogrammes/alimentation-loisirs/cinema/documentaire.jpg",
    "./pictogrammes/alimentation-loisirs/cinema/actualites.jpg",
    "./pictogrammes/alimentation-loisirs/cinema/sport.jpg",
    "./pictogrammes/alimentation-loisirs/cinema/emission_tv.jpg",
    "./pictogrammes/alimentation-loisirs/cinema/cinema.jpg",
    "./pictogrammes/alimentation-loisirs/jeux.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/jeux_video.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/sudoku.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/echecs.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/jeux_de_cartes.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/jeux_de_societe.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/puzzle.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/mots_croises.jpg",
    "./pictogrammes/alimentation-loisirs/jeux/jeu_de_dames.jpg",
    "./pictogrammes/alimentation-loisirs/creatif.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/dessiner.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/peindre.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/cuisiner.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/poterie.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/tricot.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/couture.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/bricolage.jpg",
    "./pictogrammes/alimentation-loisirs/creatif/photographie.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/se_promener.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/velo.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/randonnee.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/observer_nature.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/jardiner.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/peche.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/se_reposer.jpg",
    "./pictogrammes/alimentation-loisirs/pleinair/mediter.jpg",
    "./pictogrammes/alimentation-loisirs/social.jpg",
    "./pictogrammes/alimentation-loisirs/social/restaurant.jpg",
    "./pictogrammes/alimentation-loisirs/social/cafe.jpg",
    "./pictogrammes/alimentation-loisirs/social/musee.jpg",
    "./pictogrammes/alimentation-loisirs/social/theatre.jpg",
    "./pictogrammes/alimentation-loisirs/social/amis.jpg",
    "./pictogrammes/alimentation-loisirs/social/famille.jpg",
    "./pictogrammes/alimentation-loisirs/social/discuter.jpg",
    "./pictogrammes/alimentation-loisirs/social/voyager.jpg",
    "./pictogrammes/alimentation-loisirs/numerique.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/telephone.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/tablette.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/internet.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/emails.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/messages.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/appels_video.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/photos.jpg",
    "./pictogrammes/alimentation-loisirs/numerique/reseaux_sociaux.jpg"
];


self.addEventListener("install", function(event) {

    event.waitUntil(

        caches
            .open(CACHE_NAME)
            .then(function(cache) {

                const requests =
                    FILES_TO_CACHE.map(function(url) {

                        return new Request(
                            url,
                            {
                                cache: "reload"
                            }
                        );

                    });

                return cache.addAll(requests);

            })
            .then(function() {

                return self.skipWaiting();

            })

    );

});


self.addEventListener("activate", function(event) {

    event.waitUntil(

        caches
            .keys()
            .then(function(cacheNames) {

                return Promise.all(

                    cacheNames.map(function(cacheName) {

                        const isVoxHelpCache =
                            cacheName.startsWith("legacy-voxhelp33-");

                        if (
                            isVoxHelpCache &&
                            cacheName !== CACHE_NAME
                        ) {

                            return caches.delete(cacheName);

                        }

                    })

                );

            })
            .then(function() {

                return self.clients.claim();

            })

    );

});


self.addEventListener("fetch", function(event) {

    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                return cache.match(event.request, {
                    ignoreSearch: true
                });
            })
            .then(function(cachedResponse) {
                return cachedResponse || fetch(event.request);
            })
    );

});