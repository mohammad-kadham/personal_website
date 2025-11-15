const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const innerContainer = document.getElementById('inner-container');
const items = document.querySelectorAll('.offers__item');
const totalItems = items.length;
console.log(totalItems);


let currentTranslateX = 0;
let sequence = 0;

const updateTranslateX = (newTranslateX) => {
    console.log('the current translate: ' + newTranslateX);
 items.forEach((item, index) => {
        if (item.dataset.seq == sequence) {
            item.style.transform = 'scale(1.2)';
            item.style.zIndex = '10';
            item.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.7)';
        }else{
            item.style.transform = 'scale(1)';
            item.style.zIndex = '1';
            item.style.boxShadow = 'none';
        }
    })

    innerContainer.style.transform = `translateX(${newTranslateX}%)`;
    currentTranslateX = newTranslateX;
   

}


btnNext.addEventListener('click', () => {
    if (currentTranslateX === (totalItems - 2) * (-100 / totalItems)) {
        return;
    } else {
        sequence++;
        updateTranslateX(-100 / totalItems + currentTranslateX);
    }

    console.log(sequence);
})
btnPrev.addEventListener('click', () => {

    if (currentTranslateX > 0) {
        return;
    } else {
        sequence--;
        updateTranslateX(currentTranslateX + 100 / totalItems);
    }
    console.log(sequence);
})


