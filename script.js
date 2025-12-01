const giftGifs = [
    'pixil-gif-drawing.gif',
    'pixil-gif-drawing (2).gif',
    'pixil-gif-drawing (3).gif',
    'pixil-gif-drawing (4).gif',
    'pixil-gif-drawing (5).gif',
    'pixil-gif-drawing (6).gif',
    'pixil-gif-drawing (7).gif',
    'pixil-gif-drawing (8).gif',
    'pixil-gif-drawing (9).gif',
    'pixil-gif-drawing (10).gif',
    'pixil-gif-drawing (12).gif'
];

const celebrationMessages = [
    "Congrats!",
    "You did it!",
    "I'm so proud of you!",
    "Never doubted you!",
    "I love you!",
    "So happy for you!",
    "🎉🎉🎉"
];

const personalMessage = "Congrats on getting your coop extended! I knew you could do it! Never doubted you for a second. I know how hard you've worked and I'm extremely proud of you. Awwwwww my cute little baby is a little successful tech bro. You're so cute! I'm really happy for you honey, I hope the next months will go by smoothly and if your boss does anything I'll go beat him up! I love you honey, congrats!!!";

let gifts = [];
let bottomGifts = [];

const giftsContainer = document.getElementById('giftsContainer');
const hoverMessage = document.getElementById('hoverMessage');
const hardcodedMessage = document.getElementById('hardcodedMessage');

document.addEventListener('DOMContentLoaded', () => {
    hardcodedMessage.textContent = personalMessage;
    startDroppingGifts();
});

function createGift() {
    const gift = document.createElement('div');
    gift.className = 'gift falling';
    
    const randomGif = giftGifs[Math.floor(Math.random() * giftGifs.length)];
    const img = document.createElement('img');
    img.src = randomGif;
    img.alt = 'Celebration gift';
    gift.appendChild(img);
    
    const startX = Math.random() * (window.innerWidth - 100);
    gift.style.left = startX + 'px';
    gift.style.top = '-100px';
    gift.style.position = 'fixed';
    
    const fallDuration = 3 + Math.random() * 3;
    gift.style.animationDuration = fallDuration + 's';
    
    const delay = Math.random() * 2;
    gift.style.animationDelay = delay + 's';
    
    giftsContainer.appendChild(gift);
    
    gift.addEventListener('mouseenter', (e) => {
        showHoverMessage(e, gift);
    });
    
    gift.addEventListener('mouseleave', () => {
        hideHoverMessage();
    });
    
    const handleAnimationEnd = () => {
        if (!gift.classList.contains('piled')) {
            gift.classList.remove('falling');
            gift.classList.add('piled');
            
            const rect = gift.getBoundingClientRect();
            const currentX = rect.left;
            const currentY = rect.top;
            
            requestAnimationFrame(() => {
                gift.style.transform = 'none';
                gift.style.transition = 'none';
                pileUpGift(gift, currentX, currentY);
            });
        }
    };
    
    gift.addEventListener('animationend', handleAnimationEnd);
    
    setTimeout(() => {
        if (gift.classList.contains('falling')) {
            handleAnimationEnd();
        }
    }, 10000);
    
    gifts.push(gift);
}

function pileUpGift(gift, x, currentY) {
    const giftWidth = 60;
    const giftHeight = 60;
    const spacing = 2;
    const bottomOffset = 20;
    
    let pileX = Math.max(0, Math.min(x, window.innerWidth - giftWidth));
    let pileY = window.innerHeight - giftHeight - bottomOffset;
    
    let foundPosition = false;
    let attempts = 0;
    
    while (!foundPosition && attempts < 100) {
        let collision = false;
        let lowestCollisionY = window.innerHeight;
        
        for (let existingGift of bottomGifts) {
            const existingRect = existingGift.getBoundingClientRect();
            
            if (pileX < existingRect.right + spacing &&
                pileX + giftWidth > existingRect.left - spacing) {
                
                if (existingRect.top < lowestCollisionY) {
                    lowestCollisionY = existingRect.top;
                }
                collision = true;
            }
        }
        
        if (!collision) {
            foundPosition = true;
        } else {
            pileY = lowestCollisionY - giftHeight - spacing;
            
            if (pileY < 0) {
                pileX = Math.random() * (window.innerWidth - giftWidth);
                pileY = window.innerHeight - giftHeight - bottomOffset;
            } else {
                foundPosition = true;
            }
        }
        
        attempts++;
    }
    
    pileX = Math.max(0, Math.min(pileX, window.innerWidth - giftWidth));
    pileY = Math.max(0, Math.min(pileY, window.innerHeight - giftHeight));
    
    gift.style.left = pileX + 'px';
    gift.style.top = pileY + 'px';
    gift.style.transform = 'none';
    gift.style.animation = 'none';
    
    bottomGifts.push(gift);
}

function showHoverMessage(e, gift) {
    const message = celebrationMessages[Math.floor(Math.random() * celebrationMessages.length)];
    hoverMessage.textContent = message;
    
    const rect = gift.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;
    
    hoverMessage.style.left = x + 'px';
    hoverMessage.style.top = y + 'px';
    hoverMessage.classList.add('show');
}

function hideHoverMessage() {
    hoverMessage.classList.remove('show');
}

function startDroppingGifts() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createGift(), i * 500);
    }
    
    setInterval(() => {
        createGift();
    }, 1500);
}

window.addEventListener('resize', () => {
    bottomGifts.forEach(gift => {
        const currentLeft = parseFloat(gift.style.left);
        if (currentLeft > window.innerWidth - 60) {
            gift.style.left = (window.innerWidth - 60) + 'px';
        }
    });
});
