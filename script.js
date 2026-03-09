/**
 * Updates the main display area with the hovered thumbnail's image and alt text
 * @param {HTMLElement} previewPic
 */
function upDate(previewPic) {
    const mainImage = document.querySelector('#image');
    mainImage.style.backgroundImage = `url(${previewPic.src})`;

    mainImage.innerText = previewPic.alt;
}


function undo() {
    const mainImage = document.querySelector('#image');
    mainImage.style.backgroundImage = '';
    mainImage.innerText = 'Hover over an image below to display here.';
}
