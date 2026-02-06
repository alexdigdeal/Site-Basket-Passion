const donneesNBA = {
    1984: [
        {
            equipe: "Chicago Bulls",
            joueurs: [
                "Michael Jordan",
                "Orlando Woolridge",
                "Dave Corzine",
                "Quintin Dailey"
            ]
        }
    ],

1996: [
    {
        equipe: "Chicago Bulls",
        joueurs: [
            "Michael Jordan",
            "Scottie Pippen",
            "Dennis Rodman",
            "Toni Kukoč",
            "Ron Harper",
            "Steve Kerr",
            "Luc Longley",
            "Bill Wennington",
            "Randy Brown",
            "James Edwards",
            "Jack Haley",
            "Jud Buechler"
        ]
    }
],

    2026: [
        {
            equipe: "Los Angeles Lakers",
            joueurs: [
                "LeBron James",
                "Anthony Davis",
                "Austin Reaves",
                "Rui Hachimura"
            ]
        },
        {
            equipe: "Boston Celtics",
            joueurs: [
                "Jayson Tatum",
                "Jaylen Brown",
                "Jrue Holiday",
                "Kristaps Porziņģis"
            ]
        }
    ]
};

function changerAnnee(annee) {
    const section = document.getElementById("equipes");
    section.innerHTML = "";

    const equipes = donneesNBA[annee];

    equipes.forEach(equipe => {
        const div = document.createElement("div");
        div.className = "equipe-card";

        let html = `<h3>${equipe.equipe}</h3><ul>`;
        equipe.joueurs.forEach(joueur => {
            html += `<li>${joueur}</li>`;
        });
        html += "</ul>";

        div.innerHTML = html;
        section.appendChild(div);
    });
}
