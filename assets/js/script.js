import {collectedCard} from "./collectedCard.js";
import { collectionList } from "./dico.js";
const btns = document.querySelectorAll(".gacha-button");
const resp = document.querySelector(".result");

function selectBtn(elt){
    elt.addEventListener("click", (event) => {
        for (let country of Object.keys(collectionList)){
            if (country === event.target.dataset.collection){
                let res = []
                for (let modelRarityitem of Object.keys(collectionList[event.target.dataset.collection])){
                    res.push(collectionList[event.target.dataset.collection][modelRarityitem]["rarity"])
                };
                let rarity = modelRarity() 
                let isTrue = false
                while (isTrue === false){
                    if (res.includes(rarity)){ 
                        isTrue = true 
                    } 
                    else{ 
                        rarity = modelRarity() 
                    } 
                }
                let listBoosterAvailable = []
                for (let modelRarityitem of Object.keys(collectionList[event.target.dataset.collection])){
                    if (collectionList[event.target.dataset.collection][modelRarityitem]["rarity"] === rarity){
                        listBoosterAvailable.push(collectionList[event.target.dataset.collection][modelRarityitem])
                    }
                }
                let rarityItem = []
                let item = listBoosterAvailable[Math.floor(Math.random() * listBoosterAvailable.length)]
                for (let modelsRarity of Object.keys(item["models"])){
                    if (!rarityItem.includes(modelsRarity)){
                        rarityItem.push(modelsRarity)
                    }
                }
                rarityItem = rarityItem[Math.floor(Math.random() * rarityItem.length)]
                let car = item["models"][rarityItem][Math.floor(Math.random() * item["models"][rarityItem].length)]
                resp.innerHTML = `INFOS CARTE:<br>- Voiture: ${car}.<br>- Pays voiture: ${country}.<br>- Rareté Voiture: ${rarityItem}<br><br>INFOS BOOSTER CARTE:<br>- Nom Booster: ${item["booster"]}<br>- Rareté Booster:${item["rarity"]}`
            };            
        };
    });
};


function modelRarity(){
    let res = Math.floor(Math.random() * 550);
    if (res === 549){
        return "mythic";
    }
    else if (res >= 530){
        return "legendary";
    }
    else if (res >= 500){
        return "epique";
    }
    else if (res >= 425){
        return "rare";
    }
    else if (res >= 300){
        return "common";
    }
    else{
        return "veryCommon";
    };
};

btns.forEach(selectBtn);