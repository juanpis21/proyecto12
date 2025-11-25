document.addEventListener('DOMContentLoaded', function() {
    const textarea = document.getElementById('message');
    const counter = document.getElementById('counter');
    const maxLength = 250;
    
    textarea.addEventListener('input', function() {
        let length = this.value.length;
        
        if (length > maxLength) {
            this.value = this.value.substring(0, maxLength);
            length = maxLength;
        }
        
        counter.textContent = `${length} / ${maxLength}`;
        

        const atLimit = length >= maxLength;
        const nearLimit = length >= maxLength * 0.8;
        
        textarea.classList.toggle('limit-reached', atLimit);
        counter.classList.toggle('limit-reached', atLimit);
        counter.classList.toggle('near-limit', nearLimit && !atLimit);
    });
});