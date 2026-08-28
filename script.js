
function email() {
    window.location.href = "https://mail.google.com/mail/?view=cm&fs=1&to=isip_m.a.veniaminovna@mpt.ru";
}

function tg() {
    window.location.href = "https://t.me/Yelltal";
}

function number() {
    alert('8 977 305 38 34 или +7 977 305 38 34, просьба не распространять');
}


document.addEventListener('DOMContentLoaded', function() {
    
    const regulus4 = document.getElementById('regulus4');

    function scared() {
        regulus4.style.top = '4px';
        setTimeout(() => {
            regulus4.style.top = '0px';
        }, 500);  
    }

    function scheduleScare() {
        const delay = Math.random() * 3000 + 1500;
        setTimeout(() => {
            scared();
            scheduleScare();  
        }, delay);
    }
    
    scheduleScare();
    
});