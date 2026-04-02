const API_KEY = 'live_fCFxcRjxRqRU9yohUqztGBNwkedSnUFlmSkIlTuQvAoqU3CaVBHB6nbhK54zKPzm';
const catContent = document.getElementById('cat-content');
const loadCatBtn = document.getElementById('load-cat-btn');

async function fetchCatContent() {
    try {
        const response = await fetch("https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg,png,gif&format=json&has_breeds=true&order=RANDOM&limit=1", {
            headers: {
                'x-api-key': API_KEY
            }
        });
        const data = await response.json();
        return data[0];
    } catch (error) {
        console.error('Error fetching cat content:', error);
        return null;
    }
}

function renderCatContent(cat) {
    if (!cat) {
        catContent.innerHTML = '<p>无法加载猫咪内容，请稍后再试。</p>';
        return;
    }

    const catItem = document.createElement('div');
    catItem.classList.add('cat-item');

    let mediaElement;
    if (cat.url.endsWith('.mp4')) {
        mediaElement = `<video controls src="${cat.url}"></video>`;
    } else {
        mediaElement = `<img src="${cat.url}" alt="Cat Image">`;
    }

    catItem.innerHTML = `
        ${mediaElement}
        <div class="controls">
            <button class="control-btn like-btn">👍</button>
            <button class="control-btn heart-btn">❤️</button>
        </div>
    `;

    catContent.prepend(catItem);

    const likeBtn = catItem.querySelector('.like-btn');
    likeBtn.addEventListener('click', () => {
        likeBtn.classList.toggle('liked');
        showLikeAnimation(catItem);
    });

    const heartBtn = catItem.querySelector('.heart-btn');
    heartBtn.addEventListener('click', () => {
        heartBtn.classList.toggle('liked');
        showHeartAnimation(catItem);
    });
}

function showLikeAnimation(catItem) {
    const likeAnimation = document.createElement('div');
    likeAnimation.classList.add('like-animation');
    likeAnimation.innerHTML = '👍';
    catItem.appendChild(likeAnimation);

    likeAnimation.addEventListener('animationend', () => {
        likeAnimation.remove();
    });
}

function showHeartAnimation(catItem) {
    const heartAnimation = document.createElement('div');
    heartAnimation.classList.add('heart-animation');
    heartAnimation.innerHTML = '❤️';
    catItem.appendChild(heartAnimation);

    heartAnimation.addEventListener('animationend', () => {
        heartAnimation.remove();
    });
}

loadCatBtn.addEventListener('click', async () => {
    const cat = await fetchCatContent();
    renderCatContent(cat);
});

// Initial load
(async () => {
    const cat = await fetchCatContent();
    renderCatContent(cat);
})();
