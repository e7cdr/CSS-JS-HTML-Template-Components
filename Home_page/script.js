document.addEventListener('DOMContentLoaded', () => {
const container = document.getElementById('cardContainer');
for (let i = 1; i < 6; i++) {
    container.innerHTML += `
   <div class="card">
    <!-- Top Card Side-->
    <div class="image-zone">
        <div class="special-offer-sticker">
           Oferta Especial
        </div>
        <div class="new-sticker">
           New 
        </div>
     <div class="image-caption">Sticker</div>
    </div>
    <!-- Bottom Card Side-->
        <div class="text-zone">
            <div class="card-subtitle">This is a subtitle</div>
            <div class="card-title">Main Title or Title</div>
            <div class="card-description">The description</div>
            <div class="card-amenities">Amenities</div>
            <div class="card-price">Price $$$</div>
            <div class="card-button">Book</div>
            <div class="card-country">Ecuador</div>
            <div class="card-location">Azuay</div>

        </div>
   </div>
    `;
}
});